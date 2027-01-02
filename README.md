# Palavrinhas

Portuguese for a 2–3-year-old, in the spirit of Khan Academy Kids. Pipo the parrot guides a path of short, varied activities. For each theme there is:

- **a story**: Pipo asks for help (*"Ajudas-me?"*) and visits three places, teaching a few words at each and playing a game with them. A fox tries to swipe something until your child shouts *"Raposa, não!"*, and it ends with *"Conseguimos!"*, a dance and a sticker.
- **a song** on the same words: the things it's about pop in as they're named and bounce on the beat, friends dance along, every tap on the screen plays along, and the words light up as they're sung so grown-ups can join in.
- **a quick game**: stepping stones, sorting food and animals (drag and drop), popping balloons, building a snowman, counting candles, hide and seek, bossing Pipo around, bubbles to pop…

The **library** (the books button) has every song, game, story and free-play room to play again. Songs are always open.

## How it teaches

- **Hear it, say it, touch it.** Every new word appears on a big card. Pipo says it, says it again with the child (*"Diz comigo!"*), then cups his ear and waits for the child to say it out loud. After that the child taps it to make it move and make its sound.
- **Use it straight away.** Games right after each word: *"Onde está a vaca?"*, stepping stones across a river, feeding friends at a picnic, popping balloons by colour, building a snowman's face, painting a rainbow, hide and seek, counting candles, riding the train. A wrong answer says what it is (*"Isso é o porco!"*) and asks again. If the child gets stuck, the answer glows.
- **Do it with the body.** *"Bate palmas!"*, *"Bate os pés!"*, *"Toca no nariz!"*, *"Sopra as velas!"*
- **Say it, and Pipo hears it.** With the microphone switched on (a grown-up setting), Pipo waits until he hears your child say the word: the waves in his speech bubble move with the child's voice, and a sparkle pops when he's heard. Only loudness is measured, so any attempt at the word counts, and nothing is recorded. Saying *"Mais!"* gets more cookies and more bubbles.
- **Make things happen with words.** Doing words make Pipo jump, run, dance, sleep and munch, and then it's the child's turn. In *"Pipo, salta!"* the child is the boss and picks what Pipo does next.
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
9. **Pipo, salta!**: salta, corre, dança, dorme, come (and a dance party)
10. **O lanche do urso**: mais, acabou, por favor, obrigado
11. **Como te sentes?**: contente, triste, zangado, cansado
12. **Vamos a Lisboa!**: elétrico, pastel de nata, gaivota, balde, castelo de areia

The stories open one after another, each bringing its song and game. Leave a story in the middle and it carries on from the last place next time. The map's buttons:

- **The library** (the books): songs, games, stories and four free-play rooms (a farm, a street, a kitchen and a bathroom) where everything can be tapped, fed or washed, and three stars win a bonus sticker.
- **The word cards**: every word with up to three stars for how well your child knows it. Tap a word to hear it, or press **Treinar** for a quick practice of the weakest words.
- **The purple book**: the sticker book.

After each adventure a card for the grown-ups shows the words learned (tap one to hear how it's said) and two ways to use them at home.

## How it's built

- `lessons.js`: the curriculum. It holds the words, every line Pipo says (in English and Portuguese), the adventures as data and the tips for grown-ups. Each adventure is three stops, and each stop is a list of steps: `meet`, `find`, `count`, `pop`, `give`, `build`, `paint`, `peek`, `ride`, `act`, `command`, `boss`, `dance`, `more`, `polite` and `cheer`.
- `adventure.js`: Pipo's path, the library, the word collection and the engine that plays the stories and games.
- `songs.js` and `sing.js`: the songs (original lyrics and what happens on screen) and the player. The recordings are in `audio/songs/`, made by `tools/make_songs.py`: Pipo's Portugal voice chants each line on the beat, like a lengalenga, over music made with the open-source [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5). Music generators only sing Portuguese with a Brazilian accent, so they only make the music.
- `grownups.js`: the card after each adventure, the progress report and family voices.
- `sw.js` and `manifest.webmanifest`: offline play and the home-screen app (icon in `icons/`, made with `node tools/make_icons.mjs`).
- `art.js` and `art/*.js`: every picture, hand-drawn as SVG in one flat, rounded style. There are no emoji. To see them all on one page:
  ```
  ART_SIZE=200 node tools/art_sheet.mjs sheet.png            # or name files/ids: animals vaca
  ```
- `index.html`: the shared engine. It handles sound effects and music, Pipo and his voice, and the screens.
- `words.js`: shared words and sentences.
- `scenes/`: the free-play rooms.
- `audio/`: every sentence recorded with Microsoft's neural voices via [edge-tts](https://github.com/rany2/edge-tts), so it plays offline, served or opened straight from disk. Portuguese uses the Portugal voice **Raquel**. English uses **Ava Multilingual**, the newest and most conversational Edge voice. Both keep their natural pitch and speed. Anything without a recording falls back to the device's own voice, which sounds robotic, so re-record after changing any text.

After changing a song in `songs.js`, remake it (needs an ACE-Step 1.5 checkout, see the top of `tools/make_songs.py`):

```
ACE_STEP=~/ACE-Step-1.5 uv run --project ~/ACE-Step-1.5 python tools/make_songs.py <song-id> --redo
```

After changing `lessons.js` or `words.js`, re-record what changed:

```
python3 -m venv tools/.venv && tools/.venv/bin/pip install edge-tts
tools/.venv/bin/python tools/make_voice.py
```

To play every adventure automatically and check for errors and missing recordings (needs Playwright):

```
python3 -m http.server 8766 &
node tools/playtest.mjs /tmp/playtest          # or: 1 3 --pt --portrait --games
```

## Playing on the iPhone (mirrored to the TV)

1. On the iPhone, open https://palavrinhas.lmartins18.com in Safari, then tap Share → Add to Home Screen. It opens full-screen from Pipo's icon. After the first visit it keeps every recording on the phone and works with no network.
2. Turn the phone sideways and mirror it to the TV. Sound plays through the TV.

The microphone and family voices need that https address. To try changes before deploying, serve the folder from the Mac (`python3 -m http.server 8766 --directory ~/Documents/projects/palavrinhas`) and open `http://<the Mac's name>.local:8766`. Everything works that way except the microphone and family voices.

Progress is saved on the phone after every place in an adventure, and an adventure counts as done as soon as its last game is won. The phone keeps progress per address, and the Home Screen icon keeps its own progress apart from Safari, so always open the game the same way.

## Deploying (main-public)

Live at https://palavrinhas.lmartins18.com. It's fully static: `Dockerfile` copies the files into `nginx:alpine` (`nginx.conf`: the page and scripts revalidate on every visit, recordings cache for a year because their names are hashes).

Komodo pipeline, same as the other homelab apps: push to `main` → GitHub webhook → procedure `palavrinhas` → Build `palavrinhas` on main-public (image `palavrinhas:latest`, never pushed to a registry) → DeployStack `palavrinhas` (`docker-compose.yml`). The container joins the external `web` network, and the shared cloudflared tunnel maps `palavrinhas.lmartins18.com` → `http://palavrinhas:80`.

## For grown-ups

Hold the gear on the map for 2 seconds to open the settings. You can:

- choose how Pipo speaks: English while teaching Portuguese words, or only Portuguese
- open every adventure
- let Pipo hear your child with the microphone. Try it with the TV: on some iPhones, using the microphone can move the sound back to the phone. If that happens, leave it off.
- **Progress and tips**: what's done, which words are known and which are still being learned, how many days your child played this week, and every adventure's ideas for home
- **Family voices**: record yourself or a grandparent saying any word, and Pipo plays that voice instead of his own. Recordings stay on the phone.
- switch off the natural voice, or pick the backup device voice
- set the backup voice's speed
- turn the music off
- start the adventures again, or clear the sticker book
