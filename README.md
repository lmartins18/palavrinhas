# Palavrinhas

Portuguese for a 2–3-year-old, taught the way Dora teaches Spanish, with the look of Khan Academy Kids. Pipo the parrot guides a path of short adventures. Each one is a little story. Pipo asks for help (*"Ajudas-me?"*) and asks the map the way (*"Diz: Mapa!"*). Then he visits three places. At each place he teaches a few words and plays a game with them. On the way a fox tries to swipe something until your child shouts *"Raposa, não!"*. It ends with *"Conseguimos!"*, a dance and a sticker.

## How it teaches

- **Hear it, say it, touch it.** Every new word appears on a big card. Pipo says it, says it again with the child (*"Diz comigo!"*), then cups his ear and waits for the child to say it out loud. After that the child taps it to make it move and make its sound.
- **Use it straight away.** Games right after each word: *"Onde está a vaca?"*, stepping stones across a river, feeding friends at a picnic, popping balloons by colour, building a snowman's face, painting a rainbow, hide and seek, counting candles, riding the train. A wrong answer says what it is (*"Isso é o porco!"*) and asks again. If the child gets stuck, the answer glows.
- **Do it with the body.** *"Bate palmas!"*, *"Bate os pés!"*, *"Toca no nariz!"*, *"Sopra as velas!"*
- **Come back to it.** Every adventure starts by reviewing the words your child knows least well. Each adventure ends by saying all its new words again.
- **English or only Portuguese.** By default Pipo explains in English and the things themselves are always in Portuguese, like Dora. A grown-up setting switches him to Portuguese only.

## The adventures

1. **O patinho perdido**: vaca, porco, ovelha, cavalo, pato (and counting ducks)
2. **O piquenique**: maçã, banana, pão, leite, água, bolo
3. **As cores do arco-íris**: vermelho, amarelo, azul, verde
4. **O boneco de neve**: olhos, nariz, boca, mãos, pés
5. **A festa de anos**: um, dois, três, quatro, cinco
6. **Vamos visitar a avó**: carro, autocarro, comboio, bicicleta, barco, avião
7. **Às escondidas**: mãe, pai, avó, avô, bebé
8. **Boa noite, Pipo**: escova de dentes, dentes, cama, livro, lua, estrela

They open one after another. The cards button on the map shows every word with up to three stars for how well your child knows it: tap a word to hear it, or press **Treinar** for a quick practice of the weakest words. The purple book is the sticker book.

## How it's built

- `lessons.js`: the curriculum. It holds the words, every line Pipo says (in English and Portuguese) and the adventures as data. Each adventure is three stops, and each stop is a list of steps: `meet`, `find`, `count`, `pop`, `give`, `build`, `paint`, `peek`, `ride` and `act`.
- `adventure.js`: the map, the word collection and the engine that plays the adventures.
- `art.js` and `art/*.js`: every picture, hand-drawn as SVG in one flat, rounded style. There are no emoji. To see them all on one page:
  ```
  ART_SIZE=200 node tools/art_sheet.mjs sheet.png            # or name files/ids: animals vaca
  ```
- `index.html`: the shared engine. It handles sound effects and music, Pipo and his voice, and the screens.
- `words.js`: shared words and sentences.
- `scenes/`: the old free-play scenes. They still use emoji, so they are not linked from the map until they are redrawn.
- `audio/`: every sentence recorded with Microsoft's neural voices via [edge-tts](https://github.com/rany2/edge-tts), so it plays offline, served or opened straight from disk. Portuguese uses the Portugal voice **Raquel**. English uses **Ava Multilingual**, the newest and most conversational Edge voice. Both keep their natural pitch and speed. Anything without a recording falls back to the device's own voice, which sounds robotic, so re-record after changing any text.

After changing `lessons.js` or `words.js`, re-record what changed:

```
python3 -m venv tools/.venv && tools/.venv/bin/pip install edge-tts
tools/.venv/bin/python tools/make_voice.py
```

To play every adventure automatically and check for errors and missing recordings (needs Playwright):

```
python3 -m http.server 8766 &
node tools/playtest.mjs /tmp/playtest          # or: 1 3 --pt --portrait
```

## Playing on the iPhone (mirrored to the TV)

1. Serve the folder on the home network, for example from the Mac:
   ```
   python3 -m http.server 8766 --directory ~/Documents/projects/palavrinhas
   ```
2. On the iPhone, open `http://<the Mac's name>.local:8766` in Safari (the name is under System Settings → General → Sharing), then tap Share → Add to Home Screen. It opens full-screen from the icon.
3. Turn the phone sideways and mirror it to the TV. Sound plays through the TV.

Progress is saved on the phone after every place in an adventure. Leave at any point and the adventure carries on from there next time. An adventure counts as done as soon as its last game is won. The phone keeps progress per address, and the Home Screen icon keeps its own progress apart from Safari. Always open the game the same way, and use the Mac's name rather than its IP address, which can change.

## Deploying (main-public)

Live at https://palavrinhas.lmartins18.com. It's fully static: `Dockerfile` copies the files into `nginx:alpine` (`nginx.conf`: the page and scripts revalidate on every visit, recordings cache for a year because their names are hashes).

Komodo pipeline, same as the other homelab apps: push to `main` → GitHub webhook → procedure `palavrinhas` → Build `palavrinhas` on main-public (image `palavrinhas:latest`, never pushed to a registry) → DeployStack `palavrinhas` (`docker-compose.yml`). The container joins the external `web` network, and the shared cloudflared tunnel maps `palavrinhas.lmartins18.com` → `http://palavrinhas:80`.

## For grown-ups

Hold the gear on the map for 2 seconds to open the settings. You can:

- choose how Pipo speaks: English while teaching Portuguese words, or only Portuguese
- open every adventure
- see your child's progress
- switch off the natural voice, or pick the backup device voice
- set the backup voice's speed
- turn the music off
- start the adventures again, or clear the sticker book
