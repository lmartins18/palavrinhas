// Palavrinhas sing-alongs: plays a song from songs.js on the adventure stage. The words light up as
// they are sung (for the grown-ups singing along), what the song is about pops in as it's named and
// bounces on the beat, Pipo dances, and every tap on the stage plays along. Builds on adventure.js
// (the stage, worlds, actors) and index.html (sound, Pipo, confetti).

// Sounds a tap can play along with.
const PLAY = {
  boing: () => sfx.boing(), chomp: () => sfx.chomp(), chime: () => sfx.chime(pick(PENTA)), tap: () => sfx.tap(),
  pop: () => sfx.pop(), honk: () => sfx.honk(), squeak: () => sfx.squeak(),
  clap: () => { hiss(0, .06, { freq: 1500, q: .7, gain: .5 }); hiss(.012, .05, { freq: 2400, q: .9, gain: .35 }); },
};
const NUMBER = { um: 1, dois: 2, três: 3, quatro: 4, cinco: 5 };
const bare = w => w.toLowerCase().replace(/[^a-zà-ú-]/g, '');

// Every sung word with its time, the section it's in and the line it's on.
function songWords(song) {
  const t = SONG_TIMING[song.id], out = [];
  song.sections.forEach((sec, si) => sec.lines.forEach((line, li) => line.split(/\s+/).filter(Boolean).forEach(w => {
    const [start, end] = t.words[out.length] || [Infinity, Infinity];
    out.push({ w, bare: bare(w), start, end, si, li, line });
  })));
  return out;
}

// The song's recording: through Web Audio, with the audio clock telling the time; or through an <audio>
// element where it can't be fetched (opened straight from disk).
async function songTrack(file) {
  const url = `audio/songs/${file}`;
  try {
    const buffer = await fetch(url).then(res => res.arrayBuffer()).then(b => new Promise((ok, no) => audio.decodeAudioData(b, ok, no)));
    const src = audio.createBufferSource();
    src.buffer = buffer;
    src.connect(master);
    let t0 = 0;
    return {
      duration: buffer.duration,
      play() { t0 = audio.currentTime + .05; src.start(t0); return new Promise(ok => { src.onended = ok; }); },
      now: () => Math.max(0, audio.currentTime - t0),
      stop() { try { src.stop(); } catch { /* not started */ } },
    };
  } catch {
    const el = new Audio(url);
    return {
      get duration() { return el.duration || 1; },
      play() { el.play().catch(() => {}); return new Promise(ok => el.addEventListener('ended', ok, { once: true })); },
      now: () => el.currentTime,
      stop() { el.pause(); },
    };
  }
}

let singing = null;
async function startSong(song, from = 'map') {
  if (typeof SONG_TIMING === 'undefined' || !SONG_TIMING[song.id]) { say(LINES.songSoon); return; }
  const r = run = { song, from, waiting: null };
  openAdventureScreen(song.colour, null);
  setWorld(song.world);
  part('trail').innerHTML = `<span class="song-title">${art('fx-nota')}<span>${song.title}</span></span><span class="song-bar"><i></i></span>`;
  part('adv-lyrics').innerHTML = '';
  part('adv-lyrics').classList.add('on');
  music.set(0);
  // A little band of friends bouncing to the beat.
  advEl.style.setProperty('--beat', `${60 / song.bpm}s`);
  (song.band || ['coelho', 'urso']).forEach((id, k) => dance(actor(id, k ? 80 : 26, 82, 21, { idle: null })).classList.add('groove'));
  pipos().forEach(p => p.classList.add('dancing'));
  const words = songWords(song), track = await songTrack(SONG_TIMING[song.id].file);
  const s = singing = { r, song, words, track, at: 0, section: -1, line: -1, actors: [], balloons: 0, stars: 0 };
  // Play along: a tap anywhere on the stage makes a sound and a sparkle.
  advEl.addEventListener('pointerdown', s.tap = ev => {
    if (ev.target.closest('.hud, .adv-lyrics')) return;
    (PLAY[song.play] || PLAY.tap)();
    fx(ev.clientX / innerWidth * 100, ev.clientY / innerHeight * 100, pick(['fx-nota', 'fx-estrela', 'fx-brilho']),
      [{ transform: 'scale(.4)', opacity: 1 }, { transform: 'translateY(-10vmin) scale(1.2)', opacity: 0 }], { size: 6, ms: 900 });
  });
  await rest(r, 500);
  await speak(r, song.title);
  await new Promise(resolve => {
    track.play().then(resolve);
    const frame = () => {
      if (r !== run) { track.stop(); return resolve(); }
      if (track.now() > track.duration + 1) return resolve(); // in case the end is never announced
      songTick(s, track.now());
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
  alive(r);
  pipos().forEach(p => p.classList.remove('dancing'));
  part('adv-lyrics').classList.remove('on');
  confetti(); sfx.yay(); pipoDo('dancing', 2400);
  progress().done[`song:${song.id}`] = true;
  store.save();
  justDone = `song:${song.id}`;
  await speak(r, pick(PRAISE), LINES.hooray);
  await rest(r, 1200);
  leaveAdventure();
}
function stopSong() {
  const s = singing;
  if (!s) return;
  s.track.stop();
  advEl.removeEventListener('pointerdown', s.tap);
  part('adv-lyrics').classList.remove('on');
  pipos().forEach(p => p.classList.remove('dancing'));
  singing = null;
}

// What happens at time `now`: lyrics, sections coming and going, words on the beat.
function songTick(s, now) {
  const { song, words } = s;
  const dur = s.track.duration;
  $('#adv .song-bar i')?.style.setProperty('width', `${Math.min(100, now / dur * 100)}%`);
  // Which word is being sung (or the last one that was).
  while (s.at < words.length && words[s.at].start <= now) onWord(s, words[s.at++]);
  const cur = words[Math.max(0, s.at - 1)];
  if (cur && (cur.si !== s.section || cur.li !== s.line) && cur.start <= now) showLine(s, cur);
  // Highlight up to the word being sung.
  part('adv-lyrics').querySelectorAll('span[data-i]').forEach(w => w.classList.toggle('sung', Number(w.dataset.i) < s.at));
}
function showLine(s, cur) {
  if (cur.si !== s.section) enterSection(s, cur.si);
  s.line = cur.li;
  const first = s.words.findIndex(w => w.si === cur.si && w.li === cur.li);
  part('adv-lyrics').innerHTML = cur.line.split(/\s+/).filter(Boolean).map((w, k) => `<span data-i="${first + k}">${w}</span>`).join(' ');
}

// A new section: clear the last one's things and bring on this one's.
function enterSection(s, si) {
  s.section = si;
  const sec = s.song.sections[si], r = s.r;
  s.actors.forEach(a => vanish(a));
  s.actors = []; s.main = s.plate = s.peek = s.act = s.pending = s.parts = null;
  const add = (id, x, y, size, opts) => { const a = actor(id, x, y, size, opts); popIn(a); s.actors.push(a); dance(a); return a; };
  if (sec.show && !sec.drive) {
    const a = add(sec.show, sec.colour ? 44 : 52, 58, 38);
    if (sec.colour) add(null, 66, 58, 20, { html: `<span class="blob" style="--c:${COLOURS.find(c => c.pt === sec.colour).c}"></span>` });
    if (sec.feed) s.plate = add('prato', 66, 80, 20, { idle: null });
    s.main = a;
  }
  if (sec.drive) {
    const v = actor(sec.show, -20, 70, 34, { idle: null });
    s.actors.push(v); dance(v);
    const next = s.words.find(w => w.si > si), end = next ? next.start : s.track.duration;
    travel(v, 120, null, Math.max(2000, (end - s.track.now()) * 1000));
    s.main = v;
  }
  // `shows` come on one by one, spread over the section.
  if (sec.shows) {
    const mine = s.words.filter(w => w.si === si);
    s.pending = sec.shows.map((id, k) => ({ id, k, at: mine[Math.floor(k * mine.length / sec.shows.length)] }));
  }
  if (sec.parts) {
    const box = el('div', 'song-parts');
    box.append(...['olhos', 'nariz', 'boca', 'mãos', 'pés'].map(id => { const c = card(word(id), { size: 19 }); dance(c); return c; }));
    part('adv-center').append(box);
    s.actors.push(box);
    s.parts = box;
  }
  if (sec.peek) {
    const who = add(sec.peek, 52, 60, 34);
    who.classList.add('hidden');
    const door = add('porta', 52, 60, 40, { idle: null });
    door.classList.add('cover');
    s.peek = { who, door };
  }
  if (sec.stars) for (let k = 0; k < 7; k++) {
    const star = add('estrela', 14 + k * 12 + (k % 2) * 3, 18 + (k % 3) * 9, 7, { idle: 'breathe' });
    star.style.opacity = '.25';
  }
  if (sec.move && typeof perform === 'function') perform(r, word(sec.show)).catch(() => {});
  if (sec.act) s.act = DO[sec.act];
}

// Each sung word: things bounce on the beat, numbers bring balloons, names bring things on.
function onWord(s, w) {
  const sec = s.song.sections[w.si];
  if (sec.beat && sec.beat.some(b => w.bare.startsWith(b)) && s.main) {
    act(s.main, sec.drive ? 'hop' : 'jump', 450);
    const { x, y } = centreOf(s.main);
    burst(x, y - 10, 'fx-nota', 2, { size: 4, spread: 10, up: true });
  }
  if (sec.parts) {
    const id = { olhos: 'olhos', nariz: 'nariz', boca: 'boca', mãos: 'mãos', pés: 'pés' }[w.bare];
    const c = id && s.parts && [...s.parts.children].find(x => x.word.id === id);
    if (c) { c.classList.add('glow'); act(c, 'jump', 500); setTimeout(() => c.classList.remove('glow'), 600); }
  }
  if (sec.count && (NUMBER[w.bare] || w.bare.startsWith('balõ'))) {
    const n = NUMBER[w.bare];
    if (n && n > s.balloons) {
      s.balloons = n;
      const b = actor(null, 16 + n * 13, 52, 18, { html: balloonSVG(pick(COLOURS).c), idle: 'bob' });
      popIn(b); s.actors.push(b);
      dance(b, () => { const { x, y } = centreOf(b); sfx.pop(); burst(x, y, 'fx-confete', 6, { size: 4, spread: 10 }); b.remove(); });
    }
    if (n === 5) setTimeout(() => { s.balloons = 0; }, 400);
  }
  while (s.pending && s.pending.length && s.pending[0].at === w) {
    const { id, k } = s.pending.shift();
    const a = actor(id, 18 + k * (64 / Math.max(1, sec.shows.length - 1)), 60, 24);
    popIn(a); s.actors.push(a); dance(a); sfx.pop();
  }
  if (sec.stars && /brilh|estrel/.test(w.bare)) {
    const dim = s.actors.find(a => a.style.opacity === '.25');
    if (dim) { dim.style.opacity = '1'; sfx.chime(pick(PENTA)); }
  }
  if (sec.peek && w.bare === 'aqui' && s.peek && s.peek.who.classList.contains('hidden')) {
    s.peek.who.classList.remove('hidden'); s.peek.door.classList.add('open');
    act(s.peek.who, 'jump', 600); sfx.squeak();
  }
  if (sec.feed && s.plate) {
    if (w.bare === 'nham') { sfx.chomp(); act(s.main, 'squash', 300); }
    if (w.bare === 'acabou') s.plate.innerHTML = art('prato-vazio');
    if (w.bare === 'mais') { s.plate.innerHTML = art('prato'); act(s.plate, 'grow', 400); }
  }
  if (s.act && /palmas|pés|salto/.test(w.bare) && s.main) {
    act(s.main, s.act.move === 'jump' ? 'jump' : 'wiggle', 500);
    PLAY[s.song.play]?.();
  }
}

// Anything on stage dances when tapped (or does `onTap`).
function dance(a, onTap) {
  a.addEventListener('pointerdown', ev => {
    ev.stopPropagation();
    if (onTap) return onTap();
    const { x, y } = centreOf(a);
    act(a, pick(['jump', 'wiggle', 'spin', 'hop']), 700);
    (PLAY[singing?.song.play] || PLAY.tap)();
    burst(x, y, ['fx-estrela', 'fx-brilho', 'fx-coração', 'fx-nota'], 6, { size: 5, spread: 14 });
    if (a.word) say(LINES.exclaim(a.word));
  });
  return a;
}
