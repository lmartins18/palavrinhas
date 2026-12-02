# Palavrinhas

A first-words play world in **European Portuguese** for a 2–3-year-old, in the spirit of Khan Academy Kids. There is nothing to read and nothing to get wrong: every place is full of things to poke, and each one reacts, moves and says its name. Pipo the parrot dances, giggles when tickled and now and then asks "Onde está o pato?". Three right answers earn a sticker for the caderneta.

## Places

- **Quinta**: animals that jump, roll in the mud, gallop and swim, and say their names and sounds. Feed them from the tray (drag, or tap the food then the animal). The cow wants grass, and the cat says "Não, obrigado!" to a carrot. There's a rain cloud with a rainbow, a hen whose eggs hatch, a mouse in the barn and a tractor.
- **Rua**: cars, buses, the fire engine, the train, planes and a traffic light that stops and starts the traffic.
- **Cozinha**: friends at the table to feed, a fridge full of food, pots that play music and a cake to blow out.
- **Banho**: bubbles to pop, a rubber duck and a xylophone that sings the colours.

The 💃 button starts a dance party, and the 🎵 button turns the background music off.

## How it's built

`index.html` holds the engine. `words.js` holds every word and sentence. Each place is a file in `scenes/` that calls `registerScene()` and builds itself with the engine's `api`: `thing`, `act`, `travel`, `feeder` and the others. `audio/` holds each sentence recorded with Microsoft's natural Portugal Portuguese neural voice **Raquel** (via [edge-tts](https://github.com/rany2/edge-tts)), so it plays offline. Anything without a recording falls back to the device's own Portuguese voice. The pictures are Apple emoji.

After changing `words.js` or a scene, re-record what changed:

```
python3 -m venv tools/.venv && tools/.venv/bin/pip install edge-tts
tools/.venv/bin/python tools/make_voice.py            # Raquel; --voice pt-PT-DuarteNeural for a male voice
```

A scene lists every sentence it says in `phrases`, plus its new words in `words`, so the recordings always match the game.

## Playing on the iPhone (mirrored to the TV)

1. Serve the folder on the home network, for example from the Mac:
   ```
   python3 -m http.server 8766 --directory ~/Documents/projects/palavrinhas
   ```
2. On the iPhone, open `http://<the Mac's IP>:8766` in Safari, then tap Share → Add to Home Screen. It opens full-screen from the icon.
3. Turn the phone sideways and mirror it to the TV. Sound plays through the TV.

## For grown-ups

Hold the ⚙️ on the home screen for 2 seconds to open the settings. You can:

- switch off the natural voice
- pick the backup device voice
- have it say the English word too
- set the speech speed
- turn the music off
- clear the sticker book
