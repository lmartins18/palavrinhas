#!/usr/bin/env python3
"""Make the sing-alongs in songs.js: each one is chanted in time to the music, like a lengalenga, by the same
Portugal voice that speaks for Pipo (Edge's Raquel), over a backing track made with ACE-Step 1.5 (open source,
MIT licence). Music generators only sing Portuguese with a Brazilian accent, so the voice comes from Raquel and
only the music from ACE-Step.

Usage, with ACE-Step 1.5 checked out and installed (`uv sync`, then `uv pip install edge-tts librosa`):
    ACE_STEP=~/ACE-Step-1.5 uv run --project $ACE_STEP python tools/make_songs.py [song-id ...] [--redo]

Each line starts on a bar (squeezed a little if it's too long for it), each section is followed by a bar of
music, and when every word falls is written down as it's placed: audio/songs/<id>-<hash>.mp3 and
audio/songs/timing.js. Songs already made are kept unless they are named or --redo is given.
"""
import argparse
import asyncio
import hashlib
import json
import os
import subprocess
import sys
import time
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "audio" / "songs"
ACE = Path(os.environ.get("ACE_STEP", "")).expanduser()
SR = 44100
VOICE, RATE = "pt-PT-RaquelNeural", "-5%"
BACKING = ("A cheerful, bouncy instrumental backing track for a children's nursery song, like a preschool TV show. Steady, clear beat "
           "in 4/4, ukulele strumming, a simple catchy glockenspiel melody, soft hand claps, light percussion and bass. No vocals.")
LULLABY = "A gentle instrumental lullaby backing track for toddlers: music box melody, soft piano and warm strings, slow and calm, in 4/4. No vocals."
LIST_SONGS = (
    "const vm = require('vm'), fs = require('fs'); const c = vm.createContext({});"
    "vm.runInContext(fs.readFileSync(process.argv[1], 'utf8') + ';this.out = SONGS.map(s => ({ id: s.id, bpm: s.bpm, lullaby: !!s.lullaby,"
    " sections: s.sections.map(x => x.lines) }))', c);"
    "process.stdout.write(JSON.stringify(c.out));"
)


def load_songs():
    out = subprocess.run(["node", "-e", LIST_SONGS, str(ROOT / "songs.js")], check=True, capture_output=True, text=True).stdout
    return json.loads(out)


def load_timing():
    path = OUT / "timing.js"
    if not path.exists():
        return {}
    text = path.read_text()
    return json.loads(text[text.index("{"):text.rindex("}") + 1])


def save_timing(timing):
    OUT.mkdir(parents=True, exist_ok=True)
    songs = ",\n".join(f" {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False, separators=(',', ':'))}" for k, v in timing.items())
    (OUT / "timing.js").write_text("// Made by tools/make_songs.py: each song's recording and when every word is sung.\n"
                                  f"const SONG_TIMING = {{\n{songs}\n}};\n")


def decode(path, sr=SR):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(path), "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


async def say(text, path):
    """Raquel says `text` into `path`; returns where each word starts and ends (seconds)."""
    import edge_tts
    for attempt in range(8):
        try:
            words = []
            with open(path, "wb") as f:
                async for chunk in edge_tts.Communicate(text, VOICE, rate=RATE, boundary="WordBoundary").stream():
                    if chunk["type"] == "audio":
                        f.write(chunk["data"])
                    elif chunk["type"] == "WordBoundary":
                        words.append((chunk["offset"] / 1e7, (chunk["offset"] + chunk["duration"]) / 1e7))
            return words
        except Exception:
            await asyncio.sleep(3 + 3 * attempt)
    raise RuntimeError(f"could not record: {text}")


def squeeze(audio, factor):
    """Speed `audio` up by `factor` (>1) without changing its pitch."""
    if factor <= 1.001:
        return audio
    p = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={factor:.4f}",
                        "-f", "f32le", "-"], input=audio.tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.float32).copy()


def bars_of(music, bpm):
    """Where each bar starts in `music`, following the beat the backing track actually keeps; and its beat length."""
    import librosa
    y = librosa.resample(music, orig_sr=SR, target_sr=22050)
    tempo, beats = librosa.beat.beat_track(y=y, sr=22050, start_bpm=bpm, units="time", tightness=400)
    beats = list(beats)
    if len(beats) < 8:
        step = 60 / bpm
        beats = [i * step for i in range(int(len(music) / SR / step))]
    # The downbeat: of the four ways to group the beats, the one whose first beats are loudest.
    rms = librosa.feature.rms(y=y, frame_length=2048, hop_length=512)[0]
    at = lambda t: rms[min(len(rms) - 1, int(t * 22050 / 512))]
    phase = max(range(4), key=lambda j: sum(at(t) for t in beats[j::4]))
    return beats[phase::4], 60 / float(np.atleast_1d(tempo)[0] or bpm)


class Maker:
    def __init__(self):
        sys.path.insert(0, str(ACE))
        os.environ.setdefault("ACESTEP_LM_BACKEND", "mlx")
        os.environ.setdefault("TOKENIZERS_PARALLELISM", "false")
        from acestep.handler import AceStepHandler
        from acestep.llm_inference import LLMHandler
        self.dit = AceStepHandler()
        msg, ok = self.dit.initialize_service(project_root=str(ACE), config_path="acestep-v15-turbo", device="auto", offload_to_cpu=False)
        assert ok, msg
        self.llm = LLMHandler()
        msg, ok = self.llm.initialize(checkpoint_dir=str(ACE / "checkpoints"), lm_model_path="acestep-5Hz-lm-1.7B",
                                      backend="mlx", device="auto", offload_to_cpu=False, dtype=None)
        assert ok, msg

    def backing(self, song, seconds, out_dir):
        from acestep.inference import GenerationParams, GenerationConfig, generate_music
        params = GenerationParams(task_type="text2music", thinking=True, caption=LULLABY if song["lullaby"] else BACKING, lyrics="[Instrumental]",
                                  bpm=song["bpm"], timesignature="4", duration=seconds, inference_steps=8, guidance_scale=1.0, seed=-1,
                                  use_cot_caption=False)
        result = generate_music(self.dit, self.llm, params=params, config=GenerationConfig(batch_size=1, audio_format="wav"), save_dir=str(out_dir))
        if not result.success:
            raise RuntimeError(result.status_message)
        return Path(result.audios[0]["path"])


def make(maker, song, work):
    bar = 4 * 60 / song["bpm"]
    work.mkdir(parents=True, exist_ok=True)
    # 1. Raquel says every line.
    lines = []
    for si, sec in enumerate(song["sections"]):
        for li, text in enumerate(sec):
            path = work / f"line-{si}-{li}.mp3"
            words = asyncio.run(say(text, path))
            audio = decode(path)
            lead = words[0][0] if words else 0  # trim the silence before the first word
            lines.append({"si": si, "audio": audio[int(lead * SR):], "words": [(a - lead, b - lead) for a, b in words], "n": len(text.split())})
    # 2. How many bars each line needs, and the whole plan: 2 bars in, a bar after each section, 2 bars out.
    plan, k = [], 2
    for i, line in enumerate(lines):
        n = 1 if len(line["audio"]) / SR <= bar * .95 else 2
        plan.append((k, n))
        k += n
        if i + 1 == len(lines) or lines[i + 1]["si"] != line["si"]:
            k += 1
    total_bars = k + 1
    # 3. The backing track, and where its bars really fall.
    music = decode(maker.backing(song, total_bars * bar + 2.5, work))
    starts, beat = bars_of(music, song["bpm"])
    bar_at = lambda n: starts[n] if n < len(starts) else (starts[-1] + (n - len(starts) + 1) * 4 * beat if starts else n * bar)
    # 4. Each line on its bar, squeezed to fit if it must be; every word's time written down.
    voice = np.zeros(len(music) + SR * 3, np.float32)
    times = []
    for line, (b, n) in zip(lines, plan):
        t0, slot = bar_at(b), bar_at(b + n) - bar_at(b)
        factor = max(1.0, len(line["audio"]) / SR / (slot * .95))
        audio = squeeze(line["audio"], factor)
        i0 = int(t0 * SR)
        voice[i0:i0 + len(audio)] += audio[:max(0, len(voice) - i0)]
        words = [[round(t0 + a / factor, 2), round(t0 + e / factor, 2)] for a, e in line["words"]]
        # Edge marks words as it says them; keep one time per lyric word whatever it did.
        words = (words + [words[-1]] * line["n"])[:line["n"]] if words else [[round(t0, 2), round(t0 + slot, 2)]] * line["n"]
        times += words
    # 5. Voice over music: music a little lower, a touch of room on the voice.
    (work / "voice.raw").write_bytes(voice.tobytes())
    (work / "music.raw").write_bytes(music.tobytes())
    name = f"{song['id']}-{hashlib.sha1(voice.tobytes()[::97] + music.tobytes()[::97]).hexdigest()[:8]}.mp3"
    OUT.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", str(work / "voice.raw"),
                    "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", str(work / "music.raw"), "-filter_complex",
                    "[0:a]aecho=0.8:0.6:35:0.18,volume=1.6[v];[1:a]volume=0.55[m];[v][m]amix=inputs=2:normalize=0:duration=shortest,"
                    f"afade=t=out:st={len(music) / SR - 2.2:.2f}:d=2,loudnorm=I=-16:TP=-1.5",
                    "-ar", str(SR), "-b:a", "128k", str(OUT / name)], check=True)
    return name, round(len(music) / SR, 2), times


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("ids", nargs="*", help="songs to (re)make; default: every song not made yet")
    ap.add_argument("--redo", action="store_true")
    a = ap.parse_args()
    if not (ACE / "acestep").is_dir():
        sys.exit("Set ACE_STEP to an ACE-Step 1.5 checkout (see the top of this file).")
    songs, timing = load_songs(), load_timing()
    todo = [s for s in songs if (s["id"] in a.ids) or (not a.ids and (a.redo or s["id"] not in timing))]
    print(f"{len(todo)} songs to make", flush=True)
    if not todo:
        return
    maker = Maker()
    for song in todo:
        t0 = time.time()
        name, duration, words = make(maker, song, ACE / "output" / "palavrinhas" / song["id"])
        old = timing.get(song["id"], {}).get("file")
        timing[song["id"]] = {"file": name, "duration": duration, "words": words}
        save_timing(timing)
        if old and old != name:
            (OUT / old).unlink(missing_ok=True)
        print(f"{song['id']}: {name} ({duration:.0f}s long, made in {time.time() - t0:.0f}s)", flush=True)


if __name__ == "__main__":
    main()
