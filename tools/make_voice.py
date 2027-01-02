#!/usr/bin/env python3
"""Record every sentence Pipo says with Microsoft's Edge neural voices (edge-tts).

Usage (from the project folder):
    tools/.venv/bin/python tools/make_voice.py [--voice pt-PT-DuarteNeural] [--rate -10%] [--pitch +0Hz]

Portuguese is the word Pipo is teaching, so it gets a Portugal voice; English is how he explains
things while he teaches in English, in one of the newest, most conversational voices. Pitch is left
alone so both sound just like they do in Edge. Reads the sentences from words.js, lessons.js and the
scenes (via node), writes audio/<id>.mp3 for each one and audio/manifest.js mapping "lang:text" to
its file. Recordings that already exist are kept, so a re-run only records new or changed sentences;
recordings nothing uses any more are removed.
"""
import argparse
import asyncio
import hashlib
import json
import subprocess
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
AUDIO = ROOT / "audio"
# Load words.js, lessons.js, songs.js, the drawings (the scenes use them) and scenes/*.js in a sandbox and print
# allPhrases() as JSON.
LIST_PHRASES = (
    "const vm = require('vm'), fs = require('fs'), path = require('path');"
    "const root = path.dirname(process.argv[1]), js = d => fs.existsSync(path.join(root, d))"
    "  ? fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.js')).sort().map(f => path.join(root, d, f)) : [];"
    "const code = [process.argv[1], path.join(root, 'lessons.js'), path.join(root, 'songs.js'), path.join(root, 'art.js'), ...js('art'), ...js('scenes')]"
    "  .map(f => fs.readFileSync(f, 'utf8')).join('\\n;\\n') + '\\n;allPhrases()';"
    "process.stdout.write(JSON.stringify(vm.runInNewContext(code, {})));"
)


def phrases():
    out = subprocess.run(["node", "-e", LIST_PHRASES, str(ROOT / "words.js")],
                         check=True, capture_output=True, text=True).stdout
    return json.loads(out)


async def record(sem, text, voice, rate, pitch, path):
    async with sem:
        for attempt in range(5):
            try:
                # The service sometimes stalls without closing the connection; give up and retry.
                await asyncio.wait_for(edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).save(str(path)), 30)
                return
            except Exception:
                path.unlink(missing_ok=True)
                if attempt == 4:
                    raise
                await asyncio.sleep(2 * (attempt + 1))


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default="pt-PT-RaquelNeural")
    ap.add_argument("--en-voice", default="en-US-AvaMultilingualNeural")
    ap.add_argument("--rate", default="-10%", help="a little slower than normal suits a toddler")
    ap.add_argument("--pitch", default="+0Hz")
    ap.add_argument("--en-rate", default="-5%")
    ap.add_argument("--en-pitch", default="+0Hz")
    a = ap.parse_args()

    AUDIO.mkdir(exist_ok=True)
    manifest, jobs = {}, []
    sem = asyncio.Semaphore(3)
    for text, lang in phrases():
        voice, rate, pitch = (a.en_voice, a.en_rate, a.en_pitch) if lang == "en" else (a.voice, a.rate, a.pitch)
        name = hashlib.sha1(f"{voice}|{rate}|{pitch}|{text}".encode()).hexdigest()[:12] + ".mp3"
        manifest[f"{lang}:{text}"] = name
        path = AUDIO / name
        if not path.exists() or path.stat().st_size == 0:
            jobs.append(record(sem, text, voice, rate, pitch, path))
    print(f"{len(manifest)} sentences, {len(jobs)} to record", flush=True)
    results = await asyncio.gather(*jobs, return_exceptions=True)
    failed = [r for r in results if isinstance(r, Exception)]
    if failed:
        print(f"{len(failed)} could not be recorded (re-run to retry): {failed[0]}", flush=True)
    # Only list recordings that exist; the game uses the device voice for the rest.
    manifest = {k: v for k, v in manifest.items() if (AUDIO / v).exists() and (AUDIO / v).stat().st_size > 0}

    keep = set(manifest.values())
    for f in AUDIO.glob("*.mp3"):
        if f.name not in keep:
            f.unlink()
    # A script rather than JSON, so the recordings also play when index.html is opened straight from disk.
    (AUDIO / "manifest.js").write_text("// Made by tools/make_voice.py: the recording of each sentence.\n"
                                       f"const VOICE_MANIFEST = {json.dumps(manifest, ensure_ascii=False, indent=1)};\n")
    (AUDIO / "manifest.json").unlink(missing_ok=True)
    print(f"done: {len(keep)} recordings in {AUDIO}", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
