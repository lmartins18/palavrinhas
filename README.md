# Palavrinhas

A first-words game in **European Portuguese** for a 2–3-year-old, in the spirit of Khan Academy Kids. Pipo the parrot says everything out loud, so nothing has to be read. Wrong taps are never punished: Pipo names what was touched and asks again.

`index.html` plus `words.js` (every word and sentence) and `audio/`: each sentence recorded with Microsoft's natural Portugal Portuguese neural voice **Raquel** (via [edge-tts](https://github.com/rany2/edge-tts)), so it plays offline. Anything without a recording falls back to the device's own Portuguese voice. The pictures are Apple emoji.

After changing `words.js`, re-record what changed:

```
python3 -m venv tools/.venv && tools/.venv/bin/pip install edge-tts
tools/.venv/bin/python tools/make_voice.py            # Raquel; --voice pt-PT-DuarteNeural for a male voice
```

## Games

- **Explorar**: tap a picture and hear its name, with the article (*o cão*, *a vaca*) and the animal's sound.
- **Onde está?**: "Onde está o cão?" with two big choices, then three.
- **Balões**: "Rebenta o balão azul!" Pop the balloon of the right colour.
- **Contar**: tap each thing to count it (*uma, duas, três maçãs*).
- **Caderneta**: every round of 4 earns a sticker for the sticker book.

Topics: animals, food, transport, family, body and colours, all with European Portuguese words (*autocarro*, *comboio*, *bebé*, *camião*).

## Playing on the iPhone (mirrored to the TV)

1. Serve the folder on the home network, for example from the Mac:
   ```
   python3 -m http.server 8766 --directory ~/Documents/projects/palavrinhas
   ```
2. On the iPhone, open `http://<the Mac's IP>:8766` in Safari, then Share → Add to Home Screen. It opens full-screen from the icon.
3. Turn the phone sideways and mirror it to the TV. Sound plays through the TV.

**Install the Portugal voice** for the best accent: Settings → Accessibility → Spoken Content → Voices → Portuguese → Portugal → download "Joana (Enhanced)". Without a Portugal voice the game falls back to another Portuguese voice, and the grown-ups screen shows a warning.

## For grown-ups

Hold the ⚙️ on the menu for 2 seconds to open the settings: choose the voice, have it say the English word too, set the speech speed, count up to 3 or 5, or clear the sticker book.
