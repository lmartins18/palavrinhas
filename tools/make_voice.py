#!/usr/bin/env python3
"""Record every sentence Pipo says with Microsoft's Edge neural voices (edge-tts).

Usage (from the project folder):
    tools/.venv/bin/python tools/make_voice.py [--voice pt-PT-DuarteNeural] [--rate -10%] [--pitch +8Hz]

Reads the sentences from words.js (via node), writes audio/<id>.mp3 for each one and
audio/manifest.json mapping "lang:text" to its file. Recordings that already exist are kept, so a
re-run only records new or changed sentences; recordings nothing uses any more are removed.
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
# Load words.js and scenes/*.js in a sandbox and print allPhrases() as JSON.
LIST_PHRASES = (
    "const vm = require('vm'), fs = require('fs'), path = require('path');"
    "const dir = path.join(path.dirname(process.argv[1]), 'scenes');"
    "const scenes = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort() : [];"
    "const code = [process.argv[1], ...scenes.map(f => path.join(dir, f))]"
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
                await edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).save(str(path))
                return
            except Exception:
                path.unlink(missing_ok=True)
                if attempt == 4:
                    raise
                await asyncio.sleep(2 * (attempt + 1))


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default="pt-PT-RaquelNeural")
    ap.add_argument("--en-voice", default="en-GB-SoniaNeural")
    ap.add_argument("--rate", default="-10%", help="a little slower than normal suits a toddler")
    ap.add_argument("--pitch", default="+8Hz")
    a = ap.parse_args()

    AUDIO.mkdir(exist_ok=True)
    manifest, jobs = {}, []
    sem = asyncio.Semaphore(3)
    for text, lang in phrases():
        voice = a.en_voice if lang == "en" else a.voice
        name = hashlib.sha1(f"{voice}|{a.rate}|{a.pitch}|{text}".encode()).hexdigest()[:12] + ".mp3"
        manifest[f"{lang}:{text}"] = name
        path = AUDIO / name
        if not path.exists() or path.stat().st_size == 0:
            jobs.append(record(sem, text, voice, a.rate, a.pitch, path))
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
    (AUDIO / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
    print(f"done: {len(keep)} recordings in {AUDIO}", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
