// Palavrinhas: Pipo's path. For each adventure in lessons.js there is its story, a song on the same
// words (songs.js, played by sing.js) and a quick game; the library has everything to play again. This
// file holds the path, the words he has learned, the library and the engine that plays the stories
// and games: in a story Pipo asks for help, opens the map, visits three places (each teaches a few
// words, then plays a game with them), stops the fox, and it all ends with "Conseguimos!" and a
// sticker. Builds on the engine in index.html (say, sfx, act, fx, burst…) and the drawings in art/*.js.

// ---------- Progress: adventures done, where he got to in the others, and how well each word is known ----------
const progress = () => state.saved.progress;
const stat = id => (progress().words[id] ||= { seen: 0, right: 0, wrong: 0 });
function noteSeen(it) { stat(it.id).seen++; store.save(); }
function noteAnswer(it, firstTry) { stat(it.id)[firstTry ? 'right' : 'wrong']++; store.save(); }
// The days he played, for the grown-ups' report (the last couple of months are plenty).
function noteDay() {
  const today = new Date().toLocaleDateString('en-CA'), days = progress().days ||= [];
  if (days.at(-1) !== today) { days.push(today); progress().days = days.slice(-60); store.save(); }
}
// 0: not met yet, 1: met, 2: found it, 3: found it first time, again and again.
function level(id) {
  const s = progress().words[id];
  if (!s || !s.seen) return 0;
  if (s.right >= 3 && s.right > s.wrong) return 3;
  return s.right ? 2 : 1;
}
const isDone = a => !!progress().done[a.id];
const isOpen = i => state.saved.unlockAll || i === 0 || isDone(ADVENTURES[i - 1]);

// ---------- Pipo's path: each story, then its song and its game ----------
// A story opens when the one before is done; its song and game open with it, as extras on the way.
const PATH = ADVENTURES.flatMap(a => [
  { kind: 'story', id: a.id, title: a.title, icon: a.icon, colour: a.colour, story: a },
  ...SONGS.filter(s => s.after === a.id).map(song => ({ kind: 'song', id: `song:${song.id}`, title: song.title, icon: song.icon, colour: song.colour, story: a, song })),
  ...GAMES.filter(g => g.after === a.id).map(game => ({ kind: 'game', id: `game:${game.id}`, title: game.title, icon: game.icon, colour: game.colour, story: a, game })),
]);
const itemDone = item => !!progress().done[item.id];
const itemOpen = k => (PATH[k].kind === 'story' ? isOpen(ADVENTURES.indexOf(PATH[k].story)) : state.saved.unlockAll || isDone(PATH[k].story));
const nextUp = () => { const k = PATH.findIndex((item, i) => itemOpen(i) && !itemDone(item)); return k < 0 ? null : k; };
function startItem(item, from = 'map') {
  if (item.kind === 'story') startAdventure(ADVENTURES.indexOf(item.story), from);
  else if (item.kind === 'song') startSong(item.song, from);
  else startGame(item.game, from);
}
// Words met so far that Pipo can ask about ("mais" or "obrigado" can't be pointed at, so they stay out).
const knownWords = (upTo = ADVENTURES.length) => ADVENTURES.slice(0, upTo).flatMap(taught).filter(id => level(id) > 0).map(word).filter(it => !it.idea || it.ask);
function progressNote() {
  const ids = ADVENTURES.flatMap(taught);
  const met = ids.filter(id => level(id) > 0).length, well = ids.filter(id => level(id) === 3).length;
  return `Progress: ${ADVENTURES.filter(isDone).length} of ${ADVENTURES.length} adventures done, ${met} of ${ids.length} words met, ${well} known well.`;
}

// ---------- Pictures for words: drawings, paint splats for colours, dots for numbers ----------
function artHTML(it, many = null) {
  if (many) return `<span class="many">${art(many).repeat(it.n)}</span>`;
  if (it.colour) return `<span class="blob" style="--c:${it.c}"></span>`;
  if (it.n) return `<span class="num">${it.n}<span class="dots">${'<i></i>'.repeat(it.n)}</span></span>`;
  return art(it.id);
}
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = html; return e; };
function card(it, { size = 26, label = true, skin = '', many = null } = {}) {
  const c = el('button', `card${skin ? ` ${skin}` : ''}`, `<span class="art">${artHTML(it, many)}</span>${label ? `<span class="word">${it.pt}</span>` : ''}`);
  c.style.setProperty('--s', `${size}vmin`);
  c.word = it;
  return c;
}

// ---------- The map of adventures ----------
let justDone = null;
function buildMap() {
  const world = $('#map .world'), u = Math.min(innerWidth, innerHeight) / 100, H = innerHeight;
  const pad = 38 * u;
  let x = pad - 46 * u;
  const pts = PATH.map((item, i) => ({ x: (x += item.kind === 'story' ? 46 * u : 33 * u), y: H * (i % 2 ? .62 : .44) }));
  const W = Math.max(innerWidth, pts.at(-1).x + pad);
  world.style.width = `${W}px`;
  const wave = (y, amp, step) => {
    let d = `M0 ${y}`;
    for (let x = 0, k = 0; x < W + step; x += step, k++) d += ` Q${x + step / 2} ${y + (k % 2 ? amp : -amp)} ${x + step} ${y}`;
    return `${d} V${H} H0Z`;
  };
  let road = `M${pts[0].x - pad} ${pts[0].y + 10 * u} Q${pts[0].x - pad / 2} ${pts[0].y} ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], mx = (a.x + b.x) / 2;
    road += ` C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
  }
  $('#map .land').setAttribute('viewBox', `0 0 ${W} ${H}`);
  $('#map .land').innerHTML = `
    <path d="${wave(H * .34, 5 * u, 70 * u)}" fill="#b2e594"/>
    <path d="${wave(H * .46, 6 * u, 90 * u)}" fill="#8edb6a"/>
    <path d="${wave(H * .78, 4 * u, 60 * u)}" fill="#76cf55"/>
    <path d="${road}" stroke="#fff4d4" stroke-width="${8 * u}" fill="none" stroke-linecap="round"/>
    <path d="${road}" stroke="#e8b768" stroke-width="${1.2 * u}" stroke-dasharray="${2 * u} ${3 * u}" fill="none" stroke-linecap="round"/>`;
  const deco = (id, x, y, s, cls = '') => `<div class="deco ${cls}" style="left:${x}px;top:${y}px;width:${s}vmin;height:${s}vmin">${art(id)}</div>`;
  let decor = '';
  for (let x = 30 * u, k = 0; x < W; x += 75 * u, k++) decor += deco('nuvem', x, H * (k % 2 ? .2 : .14), k % 2 ? 13 : 17, 'drift');
  PATH.forEach((item, i) => {
    if (item.kind !== 'story') return;
    const p = pts[i], up = i % 2 ? -1 : 1;
    decor += deco(item.story.mapDecor[0], p.x - 20 * u, p.y + up * 26 * u + 6 * u, 13);
    decor += deco(item.story.mapDecor[1], p.x + 21 * u, p.y + up * 22 * u + 4 * u, 11);
  });
  decor += deco('árvore', 8 * u, H * .52, 22) + deco('pinheiro', W - 10 * u, H * .55, 22);
  const next = nextUp();
  const KIND = { song: 'fx-nota', game: 'fx-estrela' };
  $('#map .nodes').innerHTML = decor + PATH.map((item, i) => {
    const cls = !itemOpen(i) ? 'locked' : itemDone(item) ? 'done' : 'open';
    const badge = cls === 'locked' ? art('ui-cadeado') : cls === 'done' ? art('ui-estrela') : '';
    const n = item.kind === 'story' ? `<span class="n">${ADVENTURES.indexOf(item.story) + 1}</span>` : `<span class="n kind">${art(KIND[item.kind])}</span>`;
    return `<button class="node ${item.kind} ${cls}${i === next ? ' next' : ''}" data-i="${i}" style="left:${pts[i].x}px;top:${pts[i].y}px;--c:${item.colour}">
      ${art(item.icon)}${n}<span class="label">${item.title}</span>${badge ? `<span class="badge">${badge}</span>` : ''}</button>`;
  }).join('');
  $('#map .nodes').querySelectorAll('.node').forEach(n => n.addEventListener('click', () => tapNode(Number(n.dataset.i), n)));
  return pts;
}
function placePipo(p, u) {
  const pipo = $('#map .map-pipo');
  pipo.style.left = `${p.x - 17 * u}px`;
  pipo.style.top = `${p.y + 11 * u}px`;
}
function openMap({ hello = false } = {}) {
  show('map');
  const pts = buildMap(), u = Math.min(innerWidth, innerHeight) / 100;
  const next = nextUp(), done = justDone && PATH.findIndex(item => item.id === justDone);
  justDone = null;
  const here = done != null && done >= 0 ? done : next ?? PATH.length - 1;
  const pipo = $('#map .map-pipo');
  pipo.style.transition = 'none';
  placePipo(pts[here], u);
  void pipo.offsetWidth;
  pipo.style.transition = '';
  $('#map .scroller').scrollLeft = pts[here].x - innerWidth / 2;
  if (done != null && done >= 0 && next != null && next !== done) {
    // Pipo walks along the path to the adventure that has just opened.
    setTimeout(() => {
      placePipo(pts[next], u);
      pipoDo('dancing', 1600);
      $('#map .scroller').scrollTo({ left: pts[next].x - innerWidth / 2, behavior: 'smooth' });
    }, 700);
    setTimeout(() => {
      const node = $(`#map .node[data-i="${next}"]`);
      sfx.unlock(); act(node, 'grow', 700);
      burst(50, 50, ['fx-estrela', 'fx-brilho'], 10, { size: 6, spread: 22 });
      say(PATH[next].kind === 'story' ? LINES.newAdventure : PATH[next].title);
    }, 2300);
  } else if (next == null) {
    say(LINES.allDone);
  } else {
    say(...(hello ? [LINES.hi, LINES.itsMe] : []), LINES.adventure);
  }
  // Then the card for the grown-ups: today's words and ways to use them at home.
  // (Only while the map is still up: not over the next adventure if he has already started it.)
  if (done != null && done >= 0 && PATH[done].kind === 'story') {
    setTimeout(() => { if ($('#map').classList.contains('active')) showCoach(PATH[done].story); }, next != null && next !== done ? 4600 : 1800);
  }
}
const goMap = () => openMap();
function tapNode(i, node) {
  if (!itemOpen(i)) {
    sfx.boing(); act(node, 'shake', 600);
    const n = nextUp();
    if (n != null) act($(`#map .node[data-i="${n}"]`), 'jump', 800);
    say(LINES.firstThis);
    return;
  }
  sfx.tap(); act(node, 'squash', 400);
  setTimeout(() => startItem(PATH[i]), 300);
}

// ---------- The library: every song, game, story and room, to play again ----------
const SHELVES = [
  { id: 'songs', icon: 'fx-nota', line: LINES.songs, items: () => PATH.filter(p => p.kind === 'song') },
  { id: 'games', icon: 'fx-estrela', line: LINES.games, items: () => PATH.filter(p => p.kind === 'game') },
  { id: 'stories', icon: 'mapa', line: LINES.stories, items: () => PATH.filter(p => p.kind === 'story') },
  { id: 'rooms', icon: 'ui-brincar', line: LINES.rooms, items: () => SCENES.map(sc => ({ kind: 'room', id: sc.id, title: sc.label || sc.name, icon: sc.icon, scene: sc })) },
];
let shelf = 'songs';
function openLibrary(pick_ = shelf) {
  shelf = pick_;
  const tabs = $('#library .tabs'), grid = $('#library .grid');
  tabs.innerHTML = SHELVES.map(sh => `<button class="tab${sh.id === shelf ? ' on' : ''}" data-shelf="${sh.id}">${art(sh.icon)}</button>`).join('');
  tabs.querySelectorAll('.tab').forEach(t => t.addEventListener('pointerdown', () => { sfx.tap(); openLibrary(t.dataset.shelf); say(SHELVES.find(sh => sh.id === t.dataset.shelf).line); }));
  const items = SHELVES.find(sh => sh.id === shelf).items();
  // Songs and rooms are always open; games and stories open along the path.
  const open = item => item.kind === 'song' || item.kind === 'room' || itemOpen(PATH.indexOf(item));
  grid.innerHTML = items.map((item, k) => `<button class="tile${open(item) ? '' : ' locked'}${item.kind !== 'room' && itemDone(item) ? ' done' : ''}" data-k="${k}" style="--c:${item.colour || '#8e7cf0'}">
    ${art(item.icon)}<span class="label">${item.title}</span>${open(item) ? '' : `<span class="badge">${art('ui-cadeado')}</span>`}</button>`).join('');
  grid.querySelectorAll('.tile').forEach(t => t.addEventListener('click', () => {
    const item = items[Number(t.dataset.k)];
    if (!open(item)) { sfx.boing(); act(t, 'shake', 600); say(LINES.firstThis); return; }
    sfx.tap(); act(t, 'squash', 400);
    setTimeout(() => (item.kind === 'room' ? openScene(item.scene.id) : startItem(item, 'library')), 300);
  }));
  grid.scrollTop = 0;
  show('library');
}
$('#open-library').addEventListener('pointerdown', () => { sfx.tap(); openLibrary(); say(LINES.library); });
$('#library-home').addEventListener('pointerdown', () => { sfx.tap(); goMap(); });
document.querySelectorAll('#map .pipo').forEach(p => p.addEventListener('pointerdown', () => {
  sfx.squeak(); pipoDo('giggle', 650); say(nextUp() == null ? LINES.allDone : LINES.adventure);
}));
addEventListener('resize', () => { if ($('#map').classList.contains('active')) openMap(); });

// ---------- My words: every word from the adventures, and how well he knows it ----------
function openWords() {
  const list = $('#words .list');
  list.innerHTML = '';
  ADVENTURES.forEach(a => {
    const sec = el('section', '', `<h3>${art(a.icon)}<span>${a.title}</span></h3>`);
    const row = el('div', 'row');
    for (const id of taught(a)) {
      const it = word(id), lv = level(id), c = card(it, { size: 19 });
      if (!lv) c.classList.add('new');
      c.append(el('span', 'known', [1, 2, 3].map(k => `<span class="${lv >= k ? 'on' : ''}">${art('ui-estrela')}</span>`).join('')));
      c.addEventListener('click', () => {
        if (!lv) { sfx.boing(); act(c, 'shake', 500); return; }
        sfx.tap(); act(c, 'jump', 600); say(LINES.exclaim(it), english(it));
      });
      row.append(c);
    }
    sec.append(row);
    list.append(sec);
  });
  show('words');
  say(LINES.yourWords);
}
$('#open-words').addEventListener('pointerdown', () => { sfx.tap(); openWords(); });
$('#words-home').addEventListener('pointerdown', () => { sfx.tap(); goMap(); });
$('#practise').addEventListener('pointerdown', () => { sfx.tap(); startPractice(); });

// ---------- Worlds: the background of each place ----------
const SKY = 'linear-gradient(#5db8ff, #c4e9ff 64%)';
const hill = (y, c, k = 0) => `<path d="M0 ${y} C18 ${y - 7 + k} 34 ${y - 6 - k} 50 ${y - 1} S82 ${y + 4} 100 ${y - 4 + k} V100 H0Z" fill="${c}"/>`;
const ground = (y, c) => `<path d="M0 ${y} Q50 ${y - 5} 100 ${y + 1} V100 H0Z" fill="${c}"/>`;
const room = (wallC, floorC, fy = 74) => `<rect width="100" height="100" fill="${wallC}"/><rect y="${fy}" width="100" height="${100 - fy}" fill="${floorC}"/>
  <rect y="${fy - .8}" width="100" height="1.6" fill="#000" opacity=".07"/>`;
const ripples = (y, c, xs) => xs.map(x => `<path d="M${x} ${y} q2.5 -1.6 5 0 t5 0" stroke="${c}" stroke-width=".7" fill="none" stroke-linecap="round"/>`).join('');
const GRASS = hill(50, '#b2e594') + hill(58, '#86d862', 3) + ground(72, '#6fcb4f');
const SNOW = hill(52, '#ffffff') + hill(60, '#e8f1ff', 3) + ground(74, '#ffffff');
const NIGHT_SKY = 'linear-gradient(#131a4d, #3b3f9e 85%)';
const DAY = [['nuvem', 24, 30, 16, 'drift'], ['nuvem', 66, 24, 12, 'drift'], ['sol', 89, 32, 16, 'breathe']];
const flakes = Array.from({ length: 7 }, (_, i) => ['floco', 8 + i * 14, 10, 4, 'fall']);
// Each world: a sky, ground shapes stretched to the screen, and drawings standing at (x%, y%).
const WORLDS = {
  meadow: { sky: SKY, svg: GRASS, decor: [...DAY, ['árvore', 9, 76, 30], ['árvore', 93, 78, 22], ['girassol', 80, 74, 12], ['margarida', 32, 98, 7], ['tulipa', 68, 99, 7], ['borboleta', 42, 40, 7, 'idle-bob']] },
  river: { sky: SKY, svg: hill(44, '#b2e594') + hill(52, '#86d862', 2) + `<rect y="56" width="100" height="27" fill="#4aa8ff"/><rect y="56" width="100" height="2.5" fill="#2f8be0"/>
      ${ripples(64, '#a5dbff', [8, 30, 52, 74])}${ripples(74, '#a5dbff', [18, 44, 66, 88])}
      <path d="M0 52 H14 L11 60 H0Z" fill="#a8744a"/><path d="M100 52 H86 L89 60 H100Z" fill="#a8744a"/>` + ground(85, '#6fcb4f'),
    decor: [...DAY, ['juncos', 6, 64, 14], ['juncos', 95, 66, 12], ['pedra', 14, 97, 9], ['árvore', 90, 56, 20], ['tulipa', 80, 99, 6]] },
  pond: { sky: SKY, svg: GRASS + `<ellipse cx="56" cy="80" rx="40" ry="13" fill="#4aa8ff"/><ellipse cx="56" cy="78" rx="35" ry="9" fill="#6cc0ff"/>${ripples(80, '#b5e2ff', [30, 52, 72])}`,
    decor: [...DAY, ['árvore', 8, 74, 28], ['juncos', 18, 82, 12], ['juncos', 95, 84, 11], ['nenúfar', 38, 88, 9], ['nenúfar', 76, 86, 8], ['sapo', 88, 96, 9]] },
  orchard: { sky: SKY, svg: GRASS, decor: [...DAY, ['árvore', 16, 72, 34], ['árvore', 50, 66, 28], ['árvore', 84, 74, 34], ['abelha', 34, 40, 6, 'idle-bob'], ['flor-rosa', 30, 98, 7], ['margarida', 70, 99, 7]] },
  shop: { sky: '#ffe9c9', svg: room('#ffe9c9', '#d9a066', 76) + Array.from({ length: 10 }, (_, i) =>
      `<path d="M${i * 10} 0 H${i * 10 + 10} V7 Q${i * 10 + 5} 12 ${i * 10} 7Z" fill="${i % 2 ? '#fff' : '#ff5a5f'}"/>`).join(''),
    decor: [['prateleira', 14, 46, 22], ['prateleira', 86, 46, 22], ['planta', 6, 92, 14], ['candeeiro', 95, 90, 20]] },
  park: { sky: SKY, svg: GRASS + `<ellipse cx="58" cy="90" rx="30" ry="7" fill="#ff6b6b"/><ellipse cx="58" cy="89" rx="22" ry="4" fill="#ff8f8f"/>`,
    decor: [...DAY, ['árvore', 9, 74, 30], ['escorrega', 89, 76, 24], ['flor-rosa', 26, 98, 7], ['borboleta', 70, 36, 6, 'idle-bob']] },
  flowers: { sky: SKY, svg: GRASS, decor: [...DAY, ['tulipa', 8, 82, 10], ['girassol', 18, 76, 14], ['margarida', 30, 96, 8], ['flor-rosa', 70, 97, 8],
    ['tulipa', 82, 84, 10], ['girassol', 92, 78, 14], ['margarida', 58, 99, 7], ['borboleta', 30, 38, 7, 'idle-bob'], ['borboleta', 74, 44, 6, 'idle-bob']] },
  sea: { sky: SKY, svg: `<rect y="48" width="100" height="32" fill="#3d9be8"/><rect y="48" width="100" height="5" fill="#59b8ff"/>${ripples(60, '#8fd0ff', [10, 34, 60, 84])}${ripples(70, '#8fd0ff', [22, 48, 72])}
      <path d="M0 78 Q50 70 100 78 V100 H0Z" fill="#f6dca0"/><path d="M0 91 Q50 85 100 93 V100 H0Z" fill="#efcd85"/>`,
    decor: [...DAY, ['onda', 16, 64, 12], ['onda', 84, 66, 10], ['concha', 12, 97, 8], ['concha', 90, 95, 7], ['peixe', 62, 64, 7, 'idle-bob']] },
  forest: { sky: 'linear-gradient(#7cc8ff, #dff3d8 70%)', svg: hill(50, '#74c568') + hill(60, '#58b455', 3) + ground(74, '#4fa94a'),
    decor: [['nuvem', 40, 26, 12, 'drift'], ['pinheiro', 6, 70, 30], ['pinheiro', 20, 62, 22], ['pinheiro', 80, 64, 24], ['pinheiro', 94, 72, 30], ['árvore', 64, 60, 18],
      ['cogumelo', 24, 98, 8], ['cogumelo', 78, 97, 7], ['borboleta', 50, 34, 6, 'idle-bob']] },
  snow: { sky: 'linear-gradient(#9fd2ff, #eef7ff 70%)', svg: SNOW,
    decor: [['nuvem', 30, 26, 14, 'drift'], ['pinheiro-neve', 8, 74, 30], ['pinheiro-neve', 22, 64, 20], ['pinheiro-neve', 92, 76, 28], ['casinha', 78, 64, 22], ...flakes] },
  ice: { sky: 'linear-gradient(#9fd2ff, #eef7ff 70%)', svg: SNOW + `<ellipse cx="56" cy="84" rx="40" ry="10" fill="#bfe6ff"/><ellipse cx="50" cy="82" rx="26" ry="5" fill="#dcf2ff"/>`,
    decor: [['pinheiro-neve', 8, 74, 30], ['pinheiro-neve', 93, 74, 26], ['pinguim', 86, 92, 12], ...flakes] },
  house: { sky: '#ffe9b0', svg: room('#ffe9b0', '#d9a066', 72) + `<rect x="39" y="13" width="22" height="30" rx="2" fill="#fff"/><rect x="41" y="15" width="18" height="26" fill="#a8dcff"/>
      <rect x="49.4" y="15" width="1.2" height="26" fill="#fff"/><rect x="41" y="27.4" width="18" height="1.2" fill="#fff"/><ellipse cx="54" cy="90" rx="30" ry="6" fill="#ff9eb5"/>`,
    decor: [['sofá', 16, 86, 30], ['candeeiro', 90, 82, 26], ['quadro', 80, 36, 14], ['planta', 4, 86, 14]] },
  kitchen: { sky: '#eef6ff', svg: room('#eef6ff', '#f0b98a', 72) + Array.from({ length: 11 }, (_, i) => `<rect x="${i * 10}" y="0" width=".3" height="72" fill="#cfe0f5"/>`).join('')
      + Array.from({ length: 7 }, (_, i) => `<rect x="0" y="${i * 11}" width="100" height=".4" fill="#cfe0f5"/>`).join(''),
    decor: [['prateleira', 16, 42, 22], ['cozinha', 88, 84, 26], ['planta', 4, 86, 12]] },
  party: { sky: '#ffe0ef', svg: room('#ffe0ef', '#f6c28b', 74),
    decor: [['bandeirinhas', 25, 38, 44], ['bandeirinhas', 75, 38, 44], ['balão', 8, 66, 16, 'idle-bob'], ['balão', 93, 70, 14, 'idle-bob'], ['planta', 4, 90, 12]] },
  town: { sky: SKY, svg: [[0, 30, 14, '#ff9e7a'], [14, 22, 13, '#7cc6ff'], [27, 34, 12, '#ffd36b'], [61, 26, 13, '#b8a4ff'], [74, 32, 12, '#8fe0a8'], [86, 22, 14, '#ff9eb5']]
      .map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${62 - y}" fill="${c}"/><rect x="${x + w * .2}" y="${y + 4}" width="${w * .22}" height="4" fill="#fff" opacity=".7"/><rect x="${x + w * .58}" y="${y + 4}" width="${w * .22}" height="4" fill="#fff" opacity=".7"/>`).join('')
      + `<rect y="60" width="100" height="5" fill="#d8d2cc"/><rect y="65" width="100" height="26" fill="#6b6f80"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 12 + 2}" y="77.4" width="6" height="1.2" fill="#fff"/>`).join('')}<rect y="91" width="100" height="9" fill="#d8d2cc"/>`,
    decor: [['nuvem', 44, 20, 12, 'drift'], ['árvore', 47, 64, 18], ['semáforo', 95, 64, 20]] },
  station: { sky: SKY, svg: hill(48, '#b2e594') + `<rect y="56" width="100" height="10" fill="#d1cdd8"/><rect y="56" width="100" height="2" fill="#efecf3"/><rect y="66" width="100" height="34" fill="#a7d98b"/>
      ${Array.from({ length: 17 }, (_, i) => `<rect x="${i * 6}" y="77" width="2.4" height="12" rx=".6" fill="#9a6337"/>`).join('')}
      <rect y="79" width="100" height="1.6" fill="#7b7490"/><rect y="86" width="100" height="1.6" fill="#7b7490"/>`,
    decor: [...DAY, ['estação', 14, 60, 26], ['planta', 92, 60, 10]] },
  // Lisbon: tiled houses up the hills, cobbles and the tram line.
  lisboa: { sky: SKY, svg: hill(46, '#f3d9a4') + `<rect y="62" width="100" height="38" fill="#e9e1d4"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 8} 70 q4 -2 8 0 M${i * 8 + 4} 80 q4 -2 8 0 M${i * 8} 90 q4 -2 8 0" stroke="#d3c7b4" stroke-width=".8" fill="none"/>`).join('')}
      <rect y="84" width="100" height="1.4" fill="#8a8297"/><rect y="88" width="100" height="1.4" fill="#8a8297"/><rect y="2" width="100" height=".5" fill="#5d5670"/>`,
    decor: [['nuvem', 30, 20, 12, 'drift'], ['sol', 90, 22, 14, 'breathe'], ['casa-lisboa', 7, 66, 24], ['casa-lisboa', 24, 60, 20], ['casa-lisboa', 79, 62, 22],
      ['casa-lisboa', 95, 68, 24], ['gaivota', 60, 30, 7, 'idle-bob']] },
  praia: { sky: SKY, svg: `<rect y="46" width="100" height="20" fill="#3d9be8"/><rect y="46" width="100" height="4" fill="#59b8ff"/>${ripples(56, '#8fd0ff', [12, 40, 70])}
      <path d="M0 64 Q50 58 100 64 V100 H0Z" fill="#f6dca0"/><path d="M0 64 Q25 61 50 63 Q75 65 100 63" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/>
      <path d="M0 92 Q50 86 100 93 V100 H0Z" fill="#efcd85"/>`,
    decor: [...DAY, ['farol', 92, 56, 22], ['guarda-sol', 12, 82, 26], ['concha', 30, 97, 7], ['concha', 74, 95, 6], ['gaivota', 46, 30, 7, 'idle-bob']] },
  garden: { sky: SKY, svg: GRASS, decor: [...DAY, ['casinha', 86, 66, 30], ['cerca', 22, 74, 26], ['girassol', 6, 80, 14], ['tulipa', 30, 99, 7], ['margarida', 68, 99, 7], ['borboleta', 56, 36, 6, 'idle-bob']] },
  bedroom: { sky: '#d6dcff', svg: room('#d6dcff', '#b9a6ee', 74) + `<rect x="40" y="12" width="22" height="30" rx="2" fill="#fff"/><rect x="42" y="14" width="18" height="26" fill="#283075"/>
      <ellipse cx="54" cy="91" rx="28" ry="5" fill="#a48fe0"/>`,
    decor: [['candeeiro', 92, 84, 24], ['quadro', 20, 36, 14], ['planta', 5, 88, 12],
      ['fx-brilho', 46, 22, 2.6, 'twinkle'], ['fx-brilho', 56, 27, 2, 'twinkle'], ['fx-brilho', 50, 36, 2.3, 'twinkle']] },
  bathroom: { sky: '#dff6ff', svg: room('#dff6ff', '#bfe3f0', 74) + Array.from({ length: 11 }, (_, i) => `<rect x="${i * 10}" y="0" width=".3" height="74" fill="#bfe3f0"/>`).join(''),
    decor: [['banheira', 82, 92, 34], ['planta', 6, 88, 12]] },
  night: { sky: NIGHT_SKY, svg: hill(68, '#26306a') + ground(82, '#1d2556')
      + `<path d="M0 0 H13 Q9 50 15 100 H0Z" fill="#7b5cd6"/><path d="M100 0 H87 Q91 50 85 100 H100Z" fill="#7b5cd6"/><rect width="100" height="3" fill="#5a3fb0"/>`,
    decor: [['coruja', 82, 76, 10], ...Array.from({ length: 12 }, (_, i) => ['fx-brilho', 18 + (i * 37) % 64, 8 + (i * 23) % 40, i % 3 ? 2 : 3, 'twinkle'])] },
};

// ---------- The adventure screen ----------
const advEl = $('#adv');
const part = cls => $(`#adv .${cls}`);
let run = null;
class Halt extends Error {}
const pace = ms => (window.__quick ? Math.min(ms, 40) : ms);
const sleep = ms => new Promise(r => setTimeout(r, pace(ms)));
// Everything below awaits through these, so leaving an adventure stops it where it is.
const alive = r => { if (r !== run) throw new Halt(); };
async function speak(r, ...lines) { alive(r); await say(...lines); alive(r); }
async function rest(r, ms) { alive(r); await sleep(ms); alive(r); }

// Wait for a tap on one of `els`. If nothing happens Pipo asks again, and after a while the
// answer (`hint`) starts to glow. Tapping Pipo asks again straight away.
function tapOn(r, els, { prompt = null, hint = null } = {}) {
  alive(r);
  return new Promise((resolve, reject) => {
    let quiet = 0;
    const tick = setInterval(() => {
      if (r !== run) return finish(null, new Halt());
      if (talking) return;
      quiet++;
      if (prompt && quiet % 9 === 0) say(...prompt);
      if (hint && quiet === 16) hint.classList.add('glow');
    }, pace(1000));
    const onTap = ev => { ev.preventDefault(); ev.stopPropagation(); finish(ev.currentTarget); };
    els.forEach(e => e.addEventListener('pointerdown', onTap));
    r.waiting = { els, hint, again() { quiet = 0; if (prompt) say(...prompt); }, take: e => finish(e), cancel: () => finish(null, new Halt()) };
    function finish(e, err) {
      clearInterval(tick);
      els.forEach(x => x.removeEventListener('pointerdown', onTap));
      r.waiting = null;
      if (err) reject(err); else resolve(e);
    }
  });
}
document.querySelectorAll('#adv .pipo').forEach(p => p.addEventListener('pointerdown', ev => {
  ev.stopPropagation();
  sfx.squeak(); pipoDo('giggle', 650);
  if (run && run.waiting) run.waiting.again();
}));

// Pipo's "your turn!": he cups his ear and waits for the child to say it out loud. With the microphone
// on he waits until he hears him (the waves follow his voice) and asks once more if he stays quiet;
// without it he just gives him a moment. Either way the adventure carries on.
async function listen(r, it = null, ms = 3200, pic = null) {
  const b = $('#adv .bubble');
  const said = it ? `<span class="said">${artHTML(it)}<span>${it.pt}</span></span>` : pic ? `<span class="said">${art(pic)}</span>` : '';
  b.innerHTML = `<span class="ear">${art('ui-ouvido')}</span>${said}<span class="waves"><i></i><i></i><i></i></span>`;
  b.classList.add('on');
  b.classList.toggle('mic', !!ears.meter);
  pipos().forEach(p => p.classList.add('listening'));
  const show = lvl => b.style.setProperty('--lvl', lvl.toFixed(2));
  music.duck(true);
  try {
    let heard = await ears.hear(pace(6000), show, () => r !== run);
    if (heard === false) {
      await speak(r, LINES.yourTurn);
      music.duck(true);
      heard = await ears.hear(pace(5000), show, () => r !== run);
    }
    alive(r);
    if (heard === null) await rest(r, ms);
    else if (heard) {
      b.classList.add('heard');
      const { x, y } = centreOf(b);
      sfx.chime(1318.5); burst(x, y, ['fx-estrela', 'fx-brilho'], 7, { size: 5, spread: 12 });
      await rest(r, 800); // let him finish the word
    }
  } finally {
    music.duck(false);
    b.classList.remove('on', 'mic', 'heard'); pipos().forEach(p => p.classList.remove('listening'));
  }
}
// A tap on one of `els`, or (with the microphone on) saying it out loud, whichever comes first.
function tapOrSay(r, els, opts) {
  const tap = tapOn(r, els, opts), w = r.waiting;
  if (ears.meter) {
    (async () => {
      while (r.waiting === w) if (await ears.hear(pace(30000), () => {}, () => r.waiting !== w) && r.waiting === w) w.take(els[0]);
    })();
  }
  return tap;
}

const popIn = (e, delay = 0) => e.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.12)', offset: .7 }, { transform: 'none' }],
  { duration: pace(420), delay: pace(delay), easing: 'ease-out', fill: 'backwards' });
async function vanish(...els) {
  await Promise.all(els.filter(e => e.isConnected).map(e => e.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.3)', opacity: 0 }],
    { duration: pace(260), fill: 'forwards' }).finished.catch(() => {})));
  els.forEach(e => e.remove());
}
const clearStage = () => { part('adv-center').innerHTML = ''; part('adv-actors').innerHTML = ''; };
// Something standing in the world at (x%, y%), `size` vmin across.
function actor(id, x, y, size, { idle = 'bob', html = null, w = size, h = size } = {}) {
  const a = el('button', `actor${idle ? ` idle-${idle}` : ''}`, html ?? art(id));
  a.style.left = `${x}%`; a.style.top = `${y}%`;
  a.style.width = `${w}vmin`; a.style.height = `${h}vmin`; a.style.fontSize = `${size}vmin`;
  a.style.animationDelay = `${-Math.random() * 3}s`;
  part('adv-actors').append(a);
  return a;
}
// Send `from` flying into `to`, shrinking as it goes.
async function flyTo(from, to, scale = .35) {
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  await from.animate([{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${scale})` }],
    { duration: pace(600), easing: 'cubic-bezier(.5, 0, .3, 1)', fill: 'forwards' }).finished.catch(() => {});
}
const row = cards => { const r = el('div', 'choices'); r.append(...cards); part('adv-center').append(r); cards.forEach((c, i) => popIn(c, i * 90)); return r; };
// Every item once, shuffled, as many times round as needed for n rounds (never the same twice in a row).
function cycle(list, n) {
  const out = [];
  while (out.length < n) {
    const next = shuffle(list);
    if (out.length && list.length > 1 && next[0] === out[out.length - 1]) next.push(next.shift());
    out.push(...next);
  }
  return out.slice(0, n);
}
const others = (pool, it, n) => shuffle(pool.filter(x => x !== it)).slice(0, n);

// A word learned in this adventure goes into the tray in the corner, where it can be heard again.
function traySlot(it) {
  const slot = el('button', 'tray-card', artHTML(it));
  slot.word = it;
  slot.addEventListener('pointerdown', ev => {
    ev.stopPropagation(); sfx.tap(); act(slot, 'jump', 500);
    if (!run || run.waiting) say(LINES.exclaim(it), english(it));
  });
  part('adv-tray').append(slot);
  return slot;
}
async function toTray(c, it) {
  const slot = traySlot(it);
  slot.style.visibility = 'hidden';
  await flyTo(c, slot, slot.offsetWidth / c.offsetWidth);
  c.remove();
  slot.style.visibility = '';
  sfx.chime(1046.5); act(slot, 'grow', 400);
}
const REACT = { vaca: 'jump', porco: 'roll', ovelha: 'spin', cavalo: 'hop', pato: 'wiggle', banana: 'wiggle', leite: 'squash', 'água': 'wiggle',
  carro: 'shake', autocarro: 'squash', comboio: 'shake', avião: 'spin', barco: 'wiggle', 'bebé': 'wiggle', estrela: 'spin', lua: 'wiggle' };
function react(c, it) {
  const { x, y } = centreOf(c);
  act(c, REACT[it.id] || 'jump', 800);
  if (it.sound) sfx.boing(); else sfx.magic();
  burst(x, y, ['fx-brilho', 'fx-estrela', 'fx-coração'], 9, { size: 6, spread: 20 });
  if (it.n) for (let k = 0; k < it.n; k++) setTimeout(() => sfx.chime(PENTA[k + 4]), k * 170);
}
async function cheer(r, it, e) {
  const { x, y } = centreOf(e);
  sfx.yay(); act(e, 'jump', 700); pipoDo('dancing', 1300);
  burst(x, y, ['fx-estrela', 'fx-brilho', 'fx-coração'], 10, { size: 6, spread: 18 });
  await speak(r, pick(PRAISE), LINES.exclaim(it));
}
const wrongLine = it => (it.colour || it.n || it.idea ? LINES.exclaim(it) : SAY.thatIs(it));
const askFor = it => (it.n ? LINES.showMe(it) : it.ask || SAY.where(it));
// Keep asking until the right one is tapped; a wrong one says what it is. Returns the right one.
async function choose(r, els, target, ask) {
  const right = els.find(e => e.word === target);
  let misses = 0;
  say(...ask);
  for (;;) {
    const tapped = await tapOn(r, els, { prompt: ask, hint: right });
    if (tapped === right) break;
    misses++;
    sfx.boing(); act(tapped, 'shake', 600);
    say(wrongLine(tapped.word), ...ask);
    if (misses >= 2) right.classList.add('glow');
  }
  right.classList.remove('glow');
  noteAnswer(target, misses === 0);
  return right;
}
// One "Onde está…?" round with cards: returns the right card, still on screen.
async function quiz(r, target, pool, { choices = 3, size = 27, skin = '', many = null } = {}) {
  // The wrong answers are the same kind of word when there are enough: numbers with numbers, feelings with feelings.
  const kind = it => (it.n ? 'n' : it.colour ? 'colour' : it.idea ? (it.move ? 'move' : it.ask ? 'feel' : 'idea') : 'thing');
  const alike = pool.filter(it => kind(it) === kind(target));
  const cards = shuffle([target, ...others(alike.length >= choices ? alike : pool, target, choices - 1)]).map(it => card(it, { size, skin, many, label: !many }));
  const box = row(cards);
  if (skin === 'stone') box.classList.add('low');
  const right = await choose(r, cards, target, [askFor(target)]);
  await cheer(r, target, right);
  return { right, cards, box };
}

// ---------- Steps: what happens at each place ----------
const STEPS = {
  // Introduce new words: look, say it together, then tap it.
  async meet(r, step) {
    if (step.say) await speak(r, ...step.say);
    for (const id of step.words) {
      const it = word(id), c = card(it, { size: 38 });
      part('adv-center').append(c);
      popIn(c); sfx.pop();
      await speak(r, LINES.look, LINES.exclaim(it), english(it));
      await speak(r, LINES.sayWith, LINES.exclaim(it));
      await listen(r, it);
      await speak(r, pick(PRAISE));
      c.classList.add('glow');
      say(LINES.tapIt);
      await tapOn(r, [c], { prompt: [LINES.tapIt] });
      c.classList.remove('glow');
      react(c, it);
      noteSeen(it);
      await speak(r, LINES.exclaim(it), SAY.sound(it));
      await toTray(c, it);
      alive(r);
    }
  },

  async find(r, step) {
    if (step.say) await speak(r, ...step.say);
    const pool = step.words.map(word);
    const list = step.targets ? step.targets.map(word) : pool;
    await speak(r, LINES.findIt);
    for (const target of cycle(list, step.rounds ?? list.length)) {
      const { right, cards, box } = await quiz(r, target, pool, { choices: step.choices || 3, size: step.skin === 'stone' ? 25 : 27, skin: step.skin, many: step.many });
      if (step.skin === 'stone') {
        const { x, y } = centreOf(right);
        sfx.splash(); burst(x, y, 'fx-gota', 6, { size: 4, spread: 10, up: true }); act(part('adv-guide'), 'hop', 600);
      }
      if (step.into === 'hero') {
        await flyTo(right, $('#adv .hero'), .3);
        right.style.visibility = 'hidden';
        sfx.pop(); act($('#adv .hero'), 'grow', 500);
      }
      await rest(r, 300);
      await vanish(...cards);
      box.remove();
    }
  },

  // Tap each one while Pipo counts: um, dois, três…
  async count(r, step) {
    const it = word(step.word), n = step.n, W = innerWidth, H = innerHeight, u = Math.min(W, H) / 100;
    const xPct = px => px / W * 100, yPct = px => px / H * 100;
    let spots;
    if (step.cake) {
      const cake = actor('bolo-velas', 56, yPct(H * .5 + 22 * u), 46, { idle: null });
      cake.style.pointerEvents = 'none';
      spots = Array.from({ length: n }, (_, i) => ({ x: xPct(W * .56 + (i - (n - 1) / 2) * 7.5 * u), y: yPct(H * .5 + 2 * u) }));
    } else {
      const cy = H * (step.y ?? 52) / 100, gap = Math.min(22 * u, W * .62 / n);
      spots = Array.from({ length: n }, (_, i) => ({ x: xPct(W * .55 + (i - (n - 1) / 2) * gap), y: yPct(cy + (i % 2 ? 5 : -5) * u) }));
    }
    const colours = shuffle(Object.values(WORDS).filter(w => w.colour));
    const els = spots.map((p, i) => it.id === 'balão'
      ? actor(null, p.x, p.y, 13, { html: balloonSVG(colours[i % colours.length].c), w: 13, h: 23, idle: 'sway' })
      : actor(it.id, p.x, p.y, step.cake ? 11 : 16, { idle: step.cake ? null : 'bob' }));
    els.forEach((e, i) => popIn(e, i * 120));
    if (step.cake) els.forEach(e => e.classList.add('candle'));
    await speak(r, SAY.countAsk(it));
    say(LINES.tapEach);
    let left = [...els];
    for (let k = 0; k < n; k++) {
      const e = await tapOn(r, left, { prompt: [LINES.tapEach], hint: left[0] });
      left = left.filter(x => x !== e);
      els.forEach(x => x.classList.remove('glow'));
      e.append(el('span', 'badge', String(k + 1)));
      sfx.chime(PENTA[k + 3]); act(e, 'jump', 600);
      await speak(r, SAY.number(it, k));
    }
    sfx.yay(); pipoDo('dancing', 1400);
    burst(55, 45, ['fx-estrela', 'fx-brilho'], 12, { size: 6, spread: 24 });
    await speak(r, SAY.countTotal(it, n));
  },

  // Pop the balloon of the colour Pipo asks for.
  async pop(r, step) {
    const colours = Object.values(WORDS).filter(w => w.colour);
    await speak(r, LINES.popIntro);
    for (const target of cycle(step.words.map(word), step.rounds)) {
      const cols = shuffle([target, ...others(colours, target, 3)]);
      const balloons = cols.map((c, i) => {
        const b = actor(null, 30 + i * 15, 50 + (i % 2 ? 6 : -4), 15, { html: balloonSVG(c.c), w: 15, h: 26, idle: 'sway' });
        b.word = c;
        b.animate([{ transform: 'translateY(80vh)' }, { transform: 'none' }], { duration: pace(900 + i * 150), easing: 'ease-out' });
        return b;
      });
      const right = await choose(r, balloons, target, [SAY.popAsk(target)]);
      const { x, y } = centreOf(right);
      sfx.pop(); burst(x, y, ['fx-brilho', 'fx-estrela', 'fx-confete'], 12, { size: 5, spread: 18 });
      right.remove();
      pipoDo('dancing', 1200);
      await speak(r, pick(PRAISE), SAY.popRight(target));
      await Promise.all(balloons.filter(b => b.isConnected).map(b =>
        b.animate([{ transform: 'none' }, { transform: 'translateY(-90vh)' }], { duration: pace(1100), easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {})));
      balloons.forEach(b => b.remove());
    }
  },

  // Feed each friend what they ask for.
  async give(r, step) {
    const friends = el('div', 'friends');
    const who = {};
    for (const id of step.friends) { who[id] = el('div', 'friend idle-bob', art(id)); friends.append(who[id]); }
    part('adv-center').append(friends);
    Object.values(who).forEach((f, i) => popIn(f, i * 150));
    await speak(r, LINES.giveIntro);
    const pool = step.words.map(word);
    for (const [fid, food] of step.rounds) {
      const it = word(food), f = who[fid];
      act(f, 'hop', 600);
      const cards = shuffle([it, ...others(pool, it, 2)]).map(o => card(o, { size: 22 }));
      const box = row(cards);
      const right = await choose(r, cards, it, [LINES.wants(word(fid), it)]);
      await flyTo(right, f, .3);
      right.style.visibility = 'hidden';
      sfx.chomp(); act(f, 'jump', 700);
      const { x, y } = centreOf(f);
      burst(x, y - 8, 'fx-coração', 6, { size: 5, spread: 12, up: true });
      await speak(r, pick(PRAISE), SAY.yum);
      await vanish(...cards);
      box.remove();
    }
    await vanish(friends);
  },

  // Put the face on the snowman: eyes, nose, mouth.
  async build(r, step) {
    const PART = { olhos: 'neve-olhos', nariz: 'neve-nariz', boca: 'neve-boca' };
    const man = el('div', 'snowman', art('boneco-vazio') + step.words.map(id => `<div class="part" data-id="${id}">${art(PART[id])}</div>`).join(''));
    part('adv-center').append(man);
    popIn(man);
    await speak(r, LINES.buildIntro);
    const pool = step.words.map(word);
    for (const it of shuffle(pool)) {
      const cards = shuffle(pool).map(o => card(o, { size: 21 }));
      const box = row(cards);
      const right = await choose(r, cards, it, [SAY.where(it)]);
      await flyTo(right, man, .3);
      right.style.visibility = 'hidden';
      man.querySelector(`[data-id="${it.id}"]`).classList.add('on');
      sfx.pop(); act(man, 'squash', 500);
      const { x, y } = centreOf(man);
      burst(x, y - 10, ['fx-brilho', 'fx-estrela'], 8, { size: 5, spread: 14 });
      await speak(r, pick(PRAISE), LINES.exclaim(it));
      await vanish(...cards);
      box.remove();
    }
    man.innerHTML = art('boneco de neve');
    sfx.yay(); act(man, 'jump', 800);
    await speak(r, LINES.exclaim(word('boneco de neve')));
    await rest(r, 500);
    await vanish(man);
  },

  // Bring each colour back to the rainbow.
  async paint(r, step) {
    const words = step.words.map(word);
    const bow = el('div', 'rainbow', `<svg viewBox="0 0 200 110">${words.map((w, i) =>
      `<path d="M${18 + i * 15} 102 A${82 - i * 15} ${82 - i * 15} 0 0 1 ${182 - i * 15} 102" stroke="#e3e0ea" stroke-width="14" fill="none" stroke-linecap="round"/>`).join('')}</svg>
      <span class="cloud l">${art('nuvem')}</span><span class="cloud r">${art('nuvem')}</span>`);
    part('adv-center').append(bow);
    popIn(bow);
    await speak(r, LINES.paintIntro);
    const arcs = bow.querySelectorAll('path');
    for (const [i, it] of words.entries()) {
      const cards = shuffle([it, ...others(words, it, 2)]).map(o => card(o, { size: 21 }));
      const box = row(cards);
      const right = await choose(r, cards, it, [SAY.where(it)]);
      await flyTo(right, bow, .3);
      right.style.visibility = 'hidden';
      arcs[i].style.stroke = it.c;
      sfx.chime(PENTA[4 + i * 2]);
      const { x, y } = centreOf(bow);
      burst(x, y, ['fx-brilho', 'fx-estrela'], 8, { size: 5, spread: 18 });
      await speak(r, pick(PRAISE), LINES.exclaim(it));
      await vanish(...cards);
      box.remove();
    }
    sfx.yay(); act(bow, 'grow', 800); pipoDo('dancing', 1500);
    await speak(r, LINES.exclaim(word('arco-íris')));
    await rest(r, 500);
    await vanish(bow);
  },

  // Hide and seek: who is behind the bush (or door)?
  async peek(r, step) {
    const pool = step.words.map(word), extra = (step.extra || []).map(word);
    await speak(r, LINES.peekIntro);
    for (const target of shuffle(pool)) {
      const spots = shuffle([target, ...others([...pool, ...extra], target, 2)]).map(it => {
        const h = el('button', 'hide', `<div class="who">${art(it.id)}</div><div class="cover">${art(step.cover)}</div>`);
        h.word = it;
        return h;
      });
      const box = row(spots);
      const ask = [SAY.where(target)], right = spots.find(s => s.word === target);
      let misses = 0;
      say(...ask);
      for (;;) {
        const tapped = await tapOn(r, spots, { prompt: ask, hint: right });
        tapped.classList.add('open'); sfx.whoosh();
        if (tapped === right) break;
        misses++; sfx.boing();
        say(SAY.thatIs(tapped.word), ...ask);
        await rest(r, 1700);
        tapped.classList.remove('open');
        if (misses >= 2) right.classList.add('glow');
      }
      right.classList.remove('glow');
      noteAnswer(target, misses === 0);
      sfx.yay(); act(right.querySelector('.who'), 'jump', 700); pipoDo('dancing', 1300);
      const { x, y } = centreOf(right);
      burst(x, y, ['fx-coração', 'fx-estrela'], 8, { size: 5, spread: 16 });
      await speak(r, pick(PRAISE), LINES.hello(target));
      await vanish(...spots);
      box.remove();
    }
  },

  // A vehicle pulls up; tap it and off we go.
  async ride(r, step) {
    const it = word(step.word);
    const v = actor(it.id, -20, step.y ?? 66, 40, { idle: null });
    await new Promise(res => requestAnimationFrame(res));
    sfx.whoosh();
    await travel(v, 52, null, pace(1500));
    alive(r);
    v.style.scale = '1 1';
    sfx.honk();
    await speak(r, LINES.ride(it));
    v.classList.add('glow');
    say(LINES.tapIt);
    await tapOn(r, [v], { prompt: [LINES.tapIt] });
    v.classList.remove('glow');
    sfx.whoosh(); pipoDo('dancing', 1500); act(part('adv-guide'), 'hop', 600);
    if (it.sound) say(SAY.sound(it));
    await travel(v, 130, null, pace(1700));
    v.remove();
  },

  // Do it with Pipo: clap, stomp, wave, blow out the candles…
  async act(r, step) {
    await speak(r, LINES.doIntro);
    for (const id of step.acts) {
      const d = DO[id];
      const c = id === 'sopra' ? null : card({ id: d.art, pt: d.pt }, { size: 32 });
      if (c) { part('adv-center').append(c); popIn(c); }
      if (d.move === 'sleep') pipoDo('sleeping', 4000); else pipoDo('dancing', 3500);
      await speak(r, d.pt, EN(d.en));
      await listen(r, null, 3600, d.art);
      if (id === 'sopra') blowOut();
      sfx.yay();
      await speak(r, pick(PRAISE));
      if (c) await vanish(c);
    }
  },

  // A doing word: look, say it together, tap it (or say it) and Pipo does it, then the child does it too.
  async command(r, step) {
    for (const id of step.words) {
      const it = word(id), c = card(it, { size: 36 });
      part('adv-center').append(c);
      popIn(c); sfx.pop();
      await speak(r, LINES.look, LINES.exclaim(it), english(it));
      await speak(r, LINES.sayWith, LINES.exclaim(it));
      await listen(r, it);
      await speak(r, pick(PRAISE));
      c.classList.add('glow');
      say(LINES.pipoDoes);
      await tapOrSay(r, [c], { prompt: [LINES.pipoDoes] });
      c.classList.remove('glow');
      noteSeen(it);
      say(LINES.exclaim(it));
      await perform(r, it);
      sfx.squeak(); pipoDo('giggle', 650);
      // His turn to do it, while the music plays.
      await speak(r, LINES.youToo, LINES.exclaim(it));
      pipoDo('dancing', pace(2600));
      [523, 659, 784, 659].forEach((f, k) => tone(f, k * .5, .3, { type: 'triangle', gain: .1 }));
      await rest(r, 2600);
      sfx.yay();
      await speak(r, pick(PRAISE));
      await toTray(c, it);
      alive(r);
    }
  },

  // He's the boss: he picks a card and Pipo does it.
  async boss(r, step) {
    await speak(r, LINES.bossIntro);
    const pool = step.words.map(word);
    for (let k = 0; k < (step.rounds || 3); k++) {
      const cards = shuffle(pool).slice(0, 3).map(it => card(it, { size: 24 }));
      const box = row(cards);
      say(LINES.bossPick);
      const tapped = await tapOn(r, cards, { prompt: [LINES.bossPick] });
      const it = tapped.word;
      tapped.classList.add('glow'); act(tapped, 'jump', 500); sfx.tap();
      noteSeen(it);
      await speak(r, LINES.bossSay(it));
      await perform(r, it);
      await vanish(...cards);
      box.remove();
    }
  },

  // Dance party: party music and lights, Pipo calls the moves and everybody does them.
  async dance(r, step) {
    music.mode = 'party'; music.set(music.level());
    part('disco').classList.add('on');
    try {
      await speak(r, LINES.danceIntro);
      for (const id of step.acts) {
        const d = DO[id], c = card({ id: d.art, pt: d.pt }, { size: 30 });
        part('adv-center').append(c); popIn(c);
        pipoDo('dancing', pace(3000));
        await speak(r, d.pt, EN(d.en));
        act(c, d.move === 'jump' ? 'jump' : 'wiggle', 700);
        await rest(r, 2400);
        const { x, y } = centreOf(c);
        sfx.yay(); burst(x, y, ['fx-estrela', 'fx-nota', 'fx-confete'], 8, { size: 5, spread: 18 });
        await vanish(c);
      }
      confetti();
      await speak(r, pick(PRAISE));
    } finally {
      music.mode = 'calm'; music.set(music.level());
      part('disco').classList.remove('on');
    }
  },

  // "Mais!": it runs out ("Acabou!") until he asks for more, out loud or by tapping "mais". Either
  // Bear's cookies, or bubbles from Pipo that he can pop.
  async more(r, step) {
    const mais = word('mais'), acabou = word('acabou');
    let friend = null, plate = null;
    if (step.bubbles) {
      await speak(r, LINES.bubbleIntro);
      await blowBubbles(r);
    } else {
      friend = actor(step.friend, 76, 82, 32);
      plate = actor('prato', 50, 86, 24, { idle: null });
      popIn(friend); popIn(plate);
    }
    const btn = card(mais, { size: 28 }), box = row([btn]);
    btn.classList.add('soft');
    for (let k = 0; k < (step.rounds || 3); k++) {
      if (friend) {
        // Bear gobbles the lot.
        for (let bite = 0; bite < 3; bite++) { act(friend, 'squash', 300); sfx.chomp(); await rest(r, 420); }
        plate.innerHTML = art('prato-vazio');
        const { x, y } = centreOf(plate);
        burst(x, y - 4, 'fx-brilho', 4, { size: 3, spread: 8 });
      }
      await speak(r, LINES.exclaim(acabou));
      if (friend) await speak(r, LINES.wantsMore(word(step.friend)));
      btn.classList.remove('soft'); btn.classList.add('glow');
      say(LINES.sayMore);
      await tapOrSay(r, [btn], { prompt: [LINES.sayMore], hint: btn });
      btn.classList.remove('glow'); btn.classList.add('soft');
      noteAnswer(mais, true); noteSeen(acabou);
      act(btn, 'jump', 500); sfx.magic();
      await speak(r, LINES.exclaim(mais));
      if (friend) {
        plate.innerHTML = art('prato'); act(plate, 'grow', 500);
        const { x, y } = centreOf(plate);
        burst(x, y - 10, ['fx-estrela', 'fx-coração'], 6, { size: 4, spread: 12, up: true });
        await speak(r, LINES.moreYum);
      } else {
        say(LINES.moreBubbles);
        await blowBubbles(r);
      }
    }
    if (friend) {
      act(friend, 'jump', 700);
      await speak(r, LINES.exclaim(word('obrigado')));
    }
    await vanish(btn, ...[friend, plate].filter(Boolean));
    box.remove();
  },

  // Friends ask nicely ("Maçã, por favor!"), he gives it, they say "Obrigado!" and so does he.
  async polite(r, step) {
    const friends = el('div', 'friends');
    const who = {};
    for (const id of step.friends) { who[id] = el('div', 'friend idle-bob', art(id)); friends.append(who[id]); }
    part('adv-center').append(friends);
    Object.values(who).forEach((f, i) => popIn(f, i * 150));
    await speak(r, LINES.politeIntro);
    const pool = step.words.map(word), thanks = word('obrigado');
    for (const [fid, food] of step.rounds) {
      const it = word(food), f = who[fid];
      act(f, 'hop', 600);
      const cards = shuffle([it, ...others(pool, it, 2)]).map(o => card(o, { size: 22 }));
      const box = row(cards);
      const right = await choose(r, cards, it, [LINES.please(word(fid), it)]);
      noteSeen(word('por favor'));
      await flyTo(right, f, .3);
      right.style.visibility = 'hidden';
      sfx.chomp(); act(f, 'jump', 700);
      const { x, y } = centreOf(f);
      burst(x, y - 8, 'fx-coração', 6, { size: 5, spread: 12, up: true });
      await speak(r, LINES.exclaim(thanks));
      await vanish(...cards);
      box.remove();
      await speak(r, LINES.sayWith, LINES.exclaim(thanks));
      await listen(r, thanks);
      noteSeen(thanks);
      await speak(r, pick(PRAISE));
    }
    await vanish(friends);
  },

  // Drag each thing (or tap it, then tap the place) to where it belongs: food in the basket, animals to the farm.
  async sort(r, step) {
    const bins = step.bins.map(([id, ids], k) => {
      const b = actor(id, k ? 82 : 18, 80, 30, { idle: null });
      b.classList.add('bin');
      b.ids = ids;
      popIn(b, k * 150);
      return b;
    });
    const binFor = c => bins.find(b => b.ids.includes(c.word.id));
    let cards = shuffle(step.bins.flatMap(([, ids]) => ids)).map(id => card(word(id), { size: 17 }));
    const box = row(cards);
    box.classList.add('sorting');
    while (cards.length) {
      const { card: c, bin } = await dropOn(r, cards, bins, binFor);
      const { x, y } = centreOf(bin);
      if (bin === binFor(c)) {
        c.style.visibility = 'hidden';
        fx(x, y - 6, c.word.id, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'translateY(4vmin) scale(.3)', opacity: 0 }], { size: 12, ms: 500 });
        cards = cards.filter(o => o !== c);
        sfx.chime(PENTA[cards.length % PENTA.length]); act(bin, 'jump', 500);
        burst(x, y - 8, ['fx-estrela', 'fx-brilho'], 6, { size: 4, spread: 12, up: true });
        noteAnswer(c.word, true);
        say(LINES.exclaim(c.word));
      } else {
        c.style.transform = '';
        sfx.boing(); act(c, 'shake', 600);
        binFor(c).classList.add('glow');
        setTimeout(() => binFor(c).classList.remove('glow'), 1500);
        say(LINES.exclaim(c.word));
      }
      await rest(r, 350);
    }
    pipoDo('dancing', 1200);
    await speak(r, pick(PRAISE));
    await vanish(...bins);
    box.remove();
  },

  // A friend is sad (or cross, or tired) until he gives them a hug.
  async cheer(r, step) {
    for (const [fid, feeling] of step.who) {
      const friend = word(fid), f = actor(fid, 62, 84, 34);
      const mood = el('div', 'mood', art(feeling));
      f.append(mood);
      popIn(f);
      await speak(r, LINES.feels(friend, word(feeling)));
      f.classList.add('glow');
      say(LINES.hug);
      await tapOn(r, [f], { prompt: [LINES.hug], hint: f });
      f.classList.remove('glow');
      const { x, y } = centreOf(f);
      sfx.yay(); act(f, 'jump', 700);
      burst(x, y - 6, 'fx-coração', 9, { size: 5, spread: 16, up: true });
      mood.innerHTML = art('contente'); act(mood, 'grow', 500);
      noteSeen(word(feeling)); noteSeen(word('contente'));
      await speak(r, LINES.feels(friend, word('contente')));
      await rest(r, 500);
      await vanish(f);
    }
  },
};

// Wait for a card to be dragged onto a bin, or tapped and then a bin tapped. Resolves { card, bin }.
function dropOn(r, cards, bins, binFor) {
  alive(r);
  return new Promise((resolve, reject) => {
    let picked = null, drag = null;
    const binAt = (x, y) => bins.find(b => { const q = b.getBoundingClientRect(); return x > q.left && x < q.right && y > q.top && y < q.bottom; });
    const down = ev => {
      ev.preventDefault(); ev.stopPropagation();
      const c = ev.currentTarget;
      picked?.classList.remove('selected');
      picked = c; c.classList.add('selected');
      drag = { c, x: ev.clientX, y: ev.clientY, moved: false };
      try { c.setPointerCapture(ev.pointerId); } catch { /* synthetic events */ }
      sfx.tap();
    };
    const move = ev => {
      if (!drag) return;
      const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
      if (Math.hypot(dx, dy) > 8) drag.moved = true;
      drag.c.style.transform = `translate(${dx}px, ${dy}px) scale(1.1)`;
    };
    const up = ev => {
      if (!drag) return;
      const { c, moved } = drag;
      drag = null;
      const bin = moved && binAt(ev.clientX, ev.clientY);
      if (bin) finish({ card: c, bin }); else if (moved) c.style.transform = '';
    };
    const tapBin = ev => { if (picked) { ev.stopPropagation(); finish({ card: picked, bin: ev.currentTarget }); } };
    cards.forEach(c => { c.addEventListener('pointerdown', down); c.addEventListener('pointermove', move); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); });
    bins.forEach(b => b.addEventListener('pointerdown', tapBin));
    const tick = setInterval(() => { if (r !== run) finish(null, new Halt()); }, 300);
    r.waiting = { els: cards, hint: null, bins, binFor, again() {}, take: c => finish({ card: c, bin: binFor(c) }), cancel: () => finish(null, new Halt()) };
    function finish(res, err) {
      clearInterval(tick);
      cards.forEach(c => { c.removeEventListener('pointerdown', down); c.removeEventListener('pointermove', move); c.removeEventListener('pointerup', up); c.removeEventListener('pointercancel', up); });
      bins.forEach(b => b.removeEventListener('pointerdown', tapBin));
      picked?.classList.remove('selected');
      r.waiting = null;
      if (err) reject(err); else resolve(res);
    }
  });
}

// Pipo does a doing word: jumps, runs off and back, dances, falls asleep or munches.
async function perform(r, it) {
  const g = part('adv-guide'), { x, y } = centreOf(g);
  if (it.move === 'jump') {
    for (let k = 0; k < 2; k++) { sfx.boing(); await act(g, 'jump', pace(650)); }
  } else if (it.move === 'run') {
    const steps = setInterval(sfx.step, 170);
    await g.animate([{ transform: 'none' }, { transform: 'translateX(90vw) rotate(8deg)', offset: .42 }, { transform: 'translateX(90vw)', opacity: 0, offset: .43 },
      { transform: 'translateX(-45vw)', opacity: 0, offset: .5 }, { transform: 'translateX(-45vw)', opacity: 1, offset: .51 }, { transform: 'none' }],
      { duration: pace(2200), easing: 'ease-in-out' }).finished.catch(() => {});
    clearInterval(steps);
  } else if (it.move === 'dance') {
    pipoDo('dancing', pace(2400));
    [523, 659, 784, 1047, 784, 659].forEach((f, k) => tone(f, k * .32, .25, { type: 'triangle', gain: .12 }));
    for (let k = 0; k < 3; k++) setTimeout(() => burst(x, y - 18, 'fx-nota', 3, { size: 5, spread: 14, up: true }), pace(k * 700));
    await rest(r, 2400);
  } else if (it.move === 'sleep') {
    pipoDo('sleeping', pace(2800));
    for (let k = 0; k < 3; k++) {
      setTimeout(() => {
        tone(110, 0, .7, { type: 'sine', to: 80, gain: .12 });
        fx(x + 6, y - 22, 'fx-z', [{ transform: 'translate(0, 0) scale(.5)', opacity: 1 }, { transform: 'translate(6vmin, -14vmin) scale(1.2)', opacity: 0 }], { size: 6, ms: 1400 });
      }, pace(k * 850));
    }
    await rest(r, 2800);
  } else if (it.move === 'eat') {
    const snack = el('div', 'snack', art('bolachas'));
    g.append(snack);
    for (let k = 0; k < 3; k++) { sfx.chomp(); act(g, 'squash', 300); burst(x - 4, y - 8, 'fx-brilho', 2, { size: 3, spread: 6 }); await rest(r, 450); }
    snack.remove();
    sfx.yay();
  }
  alive(r);
}
// Bubbles float up from Pipo; tap one and it pops.
async function blowBubbles(r, n = 9) {
  const { x, y } = centreOf(part('adv-guide'));
  for (let k = 0; k < n; k++) {
    const b = actor('fx-bolha', x + 6, y - 14, 11 + Math.random() * 7, { idle: null });
    const dx = 10 + Math.random() * 70, dy = 30 + Math.random() * 40;
    const fly = b.animate([{ transform: 'scale(.2)' }, { transform: `translate(${dx}vw, -${dy}vh) scale(1)` }], { duration: pace(3200 + Math.random() * 1500), easing: 'ease-out', fill: 'forwards' });
    fly.finished.then(() => b.remove(), () => b.remove());
    b.addEventListener('pointerdown', ev => {
      ev.stopPropagation();
      const p = centreOf(b);
      sfx.pop(); burst(p.x, p.y, 'fx-brilho', 4, { size: 3, spread: 6 });
      b.remove();
    });
    sfx.whoosh();
    await rest(r, 260);
  }
  await rest(r, 2200);
}
function blowOut() {
  sfx.whoosh();
  document.querySelectorAll('#adv .candle').forEach((c, i) => setTimeout(() => {
    c.innerHTML = art('vela-apagada') + (c.querySelector('.badge')?.outerHTML || '');
    const { x, y } = centreOf(c);
    fx(x, y - 6, 'fx-fumo', [{ transform: 'scale(.4)', opacity: .9 }, { transform: 'translateY(-10vmin) scale(1.2)', opacity: 0 }], { size: 6, ms: 1100, z: 150 });
  }, i * 120));
}

// ---------- The map Pipo asks for, and walking from place to place ----------
function setWorld(name, slide = false) {
  const w = WORLDS[name], box = part('adv-world');
  const lay = el('div', 'world-layer', `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${w.svg}</svg>` + w.decor.map(([id, x, y, s, anim]) =>
    `<div class="decor${anim ? ` ${anim}` : ''}" style="left:${x}%;top:${y}%;width:${s}vmin;height:${s}vmin;animation-delay:${(-Math.random() * 4).toFixed(1)}s">${art(id)}</div>`).join(''));
  lay.style.background = w.sky;
  const old = [...box.children];
  box.append(lay);
  if (!slide || !old.length) { old.forEach(o => o.remove()); return Promise.resolve(); }
  const ms = pace(1300);
  old.forEach(o => o.animate([{ transform: 'none' }, { transform: 'translateX(-100%)' }], { duration: ms, easing: 'ease-in-out', fill: 'forwards' })
    .finished.then(() => o.remove(), () => o.remove()));
  return lay.animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], { duration: ms, easing: 'ease-in-out' }).finished.catch(() => {});
}
function setTrail(a, here) {
  const stops = [...a.stops.map(s => s.place), null];
  part('trail').innerHTML = stops.map((p, i) => `${i ? '<span class="gap"></span>' : ''}<span class="stop${i < here ? ' done' : ''}${i === here ? ' here' : ''}">${art(p ?? a.goal)}</span>`).join('');
}
async function showMap(r, a) {
  await speak(r, LINES.askMap, LINES.sayMap, LINES.mapa);
  await listen(r, word('mapa'));
  const m = part('adv-map'), paper = $('.paper', m);
  paper.innerHTML = `<span class="map-badge">${art('mapa')}</span>` + a.stops.map((s, i) =>
    `${i ? '<span class="road"></span>' : ''}<div class="place"><span class="spot">${art(s.place)}</span><span class="name">${word(s.place).pt}</span></div>`).join('');
  m.classList.add('on');
  sfx.whoosh(); sfx.magic();
  const places = [...paper.querySelectorAll('.place')];
  const order = [LINES.first, LINES.then, LINES.last];
  try {
    for (const [i, p] of places.entries()) {
      places.forEach(x => x.classList.remove('lit'));
      p.classList.add('lit');
      sfx.chime(PENTA[5 + i * 2]);
      await speak(r, order[i], LINES.exclaim(word(a.stops[i].place)));
    }
    await speak(r, LINES.go);
  } finally { m.classList.remove('on'); }
}
async function arrive(r, a, i, walk) {
  const stop = a.stops[i];
  setTrail(a, i);
  if (walk) {
    const g = part('adv-guide');
    g.classList.add('walking');
    const steps = setInterval(sfx.step, 330);
    say(LINES.go);
    await setWorld(stop.world, true);
    clearInterval(steps);
    g.classList.remove('walking');
    alive(r);
  }
  await speak(r, LINES.exclaim(word(stop.place)));
  if (stop.say) await speak(r, ...stop.say);
}

// ---------- The fox: tap him and shout "Raposa, não!" ----------
async function fox(r, a) {
  const f = actor('raposa', 112, 78, 26, { idle: null });
  let x = 84;
  sfx.sneak();
  await travel(f, x, null, pace(1600));
  await speak(r, LINES.foxOh, a.fox);
  await speak(r, LINES.foxSay, LINES.foxNo);
  // He creeps towards Pipo while nobody stops him (but never quite gets there).
  const creep = setInterval(() => {
    if (r !== run) return clearInterval(creep);
    if (talking || x <= 46) return;
    x -= 5; sfx.sneak(); travel(f, x, null, pace(1100));
  }, pace(3200));
  try {
    for (let hits = 0; hits < 3; hits++) {
      await tapOn(r, [f], { prompt: [LINES.foxSay, LINES.foxNo], hint: f });
      f.classList.remove('glow');
      x = Math.min(x + 8, 88);
      travel(f, x, null, pace(350), { face: false });
      sfx.boing(); act(f, 'shake', 500);
      const p = centreOf(f);
      burst(p.x, p.y, ['fx-brilho', 'fx-estrela'], 6, { size: 5, spread: 12 });
      await speak(r, LINES.foxNo);
    }
  } finally { clearInterval(creep); }
  await speak(r, LINES.foxBolas);
  sfx.whoosh();
  await travel(f, 130, null, pace(900));
  f.remove();
  sfx.yay(); pipoDo('dancing', 1500);
  await speak(r, LINES.foxGone);
}

// ---------- Playing an adventure from start to finish ----------
async function review(r, a) {
  const known = knownWords(ADVENTURES.indexOf(a));
  if (known.length < 2) return;
  await speak(r, LINES.remember);
  const weakest = shuffle(known).sort((x, y) => level(x.id) - level(y.id)).slice(0, 2);
  for (const target of weakest) {
    const { cards, box } = await quiz(r, target, known, { choices: Math.min(3, known.length) });
    await rest(r, 300);
    await vanish(...cards);
    box.remove();
  }
}
const HZ = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
const PARABENS = [
  ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
  ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
  ['G4', .75], ['G4', .25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 2],
  ['F5', .75], ['F5', .25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 2],
];
function sing(r, song) {
  let t = .1;
  for (const [n, beats] of song) { tone(HZ[n], t, beats * .5, { type: 'triangle', gain: .2 }); tone(HZ[n] * 2, t, .15, { gain: .04 }); t += beats * .46; }
  return rest(r, t * 1000 + 300);
}
async function finale(r, a) {
  // It counts as soon as the last game is won, so leaving during the party loses nothing.
  progress().done[a.id] = true;
  delete progress().at[a.id];
  if (!state.saved.stickers.includes(a.icon)) state.saved.stickers.push(a.icon);
  store.save();
  justDone = a.id;
  part('adv-actors').innerHTML = '';
  const goal = el('div', 'goal idle-breathe', art(a.goal));
  part('adv-center').append(goal);
  popIn(goal);
  const tray = [...part('adv-tray').children];
  const party = !a.calm;
  if (party) { music.mode = 'party'; music.set(music.level()); part('disco').classList.add('on'); }
  tray.forEach(t => t.classList.add('partying'));
  pipos().forEach(p => p.classList.add('dancing'));
  confetti(); sfx.yay();
  const rain = setInterval(() => fx(5 + Math.random() * 90, -8, pick(['fx-estrela', 'fx-coração', 'fx-nota', 'fx-confete', 'fx-brilho']),
    [{ transform: 'translateY(0) rotate(0)' }, { transform: `translateY(115vh) rotate(${Math.random() < .5 ? '-' : ''}360deg)` }],
    { size: 5, ms: 2800, easing: 'ease-in', z: 70 }), party ? 300 : 900);
  try {
    await speak(r, LINES.did, LINES.didEn, LINES.did, LINES.hooray);
    confetti();
    await speak(r, ...a.end);
    if (a.song === 'parabens') await sing(r, PARABENS);
  } finally {
    clearInterval(rain);
    music.mode = 'calm'; music.set(music.level());
    part('disco').classList.remove('on');
    tray.forEach(t => t.classList.remove('partying'));
    pipos().forEach(p => p.classList.remove('dancing'));
  }
  // Every word once more.
  await speak(r, LINES.recap);
  for (const t of tray) {
    t.classList.add('glow'); act(t, 'jump', 500);
    await speak(r, LINES.exclaim(t.word));
    t.classList.remove('glow');
  }
  const prize = awardSticker(a.icon, 'adv');
  await speak(r, SAY.sticker);
  await rest(r, 1800);
  prize.classList.remove('on');
  if (a.calm) pipos().forEach(p => p.classList.add('sleeping'));
  await speak(r, LINES.bye);
  await rest(r, 700);
  leaveAdventure();
}
// Starts from the place he got to last time (0 for a new adventure); each place is saved once it's done.
async function play(r, a, from) {
  await rest(r, 400);
  await speak(r, a.title);
  if (from) {
    a.stops.slice(0, from).flatMap(s => s.steps).filter(s => s.do === 'meet').flatMap(s => s.words).forEach(id => traySlot(word(id)));
    await speak(r, LINES.hi, LINES.itsMe, LINES.carryOn);
  } else {
    await speak(r, LINES.hi, LINES.itsMe, ...a.story);
    await speak(r, LINES.help);
    await listen(r);
    await speak(r, LINES.great, LINES.go);
    await review(r, a);
    await showMap(r, a);
  }
  for (const [i, stop] of a.stops.entries()) {
    if (i < from) continue;
    if (i === a.stops.length - 1) await fox(r, a);
    await arrive(r, a, i, i > from);
    for (const step of stop.steps) { await STEPS[step.do](r, step); alive(r); }
    await vanish(...part('adv-center').children, ...part('adv-actors').children);
    progress().at[a.id] = i + 1;
    store.save();
  }
  setTrail(a, a.stops.length);
  await finale(r, a);
}
function openAdventureScreen(colour, hero) {
  show('adv');
  fxLayer = part('adv-fx');
  advEl.style.setProperty('--accent', colour);
  $('#adv .hero').innerHTML = hero ? art(hero) : '';
  part('adv-tray').innerHTML = '';
  part('trail').innerHTML = '';
  clearStage();
}
function startAdventure(i, origin = 'map') {
  const a = ADVENTURES[i];
  const r = run = { a, from: origin, waiting: null };
  const from = Math.min(progress().at[a.id] || 0, a.stops.length);
  ears.open();
  noteDay();
  openAdventureScreen(a.colour, a.hero);
  setWorld(a.stops[Math.min(from, a.stops.length - 1)].world);
  setTrail(a, from || -1);
  play(r, a, from).catch(err => { if (!(err instanceof Halt)) console.error(err); });
}
// Practice: a few quick rounds with the words he knows least well.
function startPractice() {
  const known = knownWords();
  if (known.length < 2) { say(LINES.needAdventure); setTimeout(goMap, 2200); return; }
  const r = run = { practice: true, waiting: null };
  ears.open();
  openAdventureScreen('#22b55a', null);
  setWorld('meadow');
  (async () => {
    await rest(r, 300);
    await speak(r, LINES.practise);
    const targets = shuffle(known).sort((x, y) => level(x.id) - level(y.id)).slice(0, 6);
    for (const target of shuffle(targets)) {
      const { cards, box } = await quiz(r, target, known, { choices: Math.min(3, known.length) });
      await rest(r, 300);
      await vanish(...cards);
      box.remove();
    }
    confetti(); sfx.yay(); pipoDo('dancing', 2000);
    await speak(r, LINES.did, LINES.hooray);
    await rest(r, 600);
    leaveAdventure();
  })().catch(err => { if (!(err instanceof Halt)) console.error(err); });
}
function leaveAdventure() {
  const r = run;
  run = null;
  if (r && r.waiting) r.waiting.cancel();
  ears.close();
  say();
  clearStage();
  part('adv-tray').innerHTML = '';
  part('adv-world').innerHTML = '';
  ['adv-map', 'prize', 'disco', 'bubble'].forEach(c => part(c).classList.remove('on'));
  part('adv-guide').classList.remove('walking');
  document.querySelectorAll('#adv .pipo').forEach(p => p.classList.remove('dancing', 'sleeping', 'listening'));
  music.mode = 'calm'; music.set(music.level());
  fxLayer = null;
  stopSong();
  if (r && r.practice) openWords(); else if (r && r.from === 'library') openLibrary(); else openMap();
}

// A quick game: a couple of steps with one adventure's words, then a cheer.
function startGame(g, from = 'map') {
  const r = run = { game: g, from, waiting: null };
  ears.open();
  noteDay();
  openAdventureScreen(g.colour, null);
  setWorld(g.world);
  part('trail').innerHTML = `<span class="song-title">${art(g.icon)}<span>${g.title}</span></span>`;
  (async () => {
    await rest(r, 400);
    await speak(r, g.title, g.intro);
    for (const step of g.steps) { await STEPS[step.do](r, step); alive(r); }
    await vanish(...part('adv-center').children, ...part('adv-actors').children);
    confetti(); sfx.yay(); pipoDo('dancing', 2000);
    progress().done[`game:${g.id}`] = true;
    store.save();
    justDone = `game:${g.id}`;
    await speak(r, LINES.did, LINES.hooray);
    await rest(r, 900);
    leaveAdventure();
  })().catch(err => { if (!(err instanceof Halt)) console.error(err); });
}
$('#adv-home').addEventListener('pointerdown', ev => { ev.stopPropagation(); sfx.tap(); leaveAdventure(); });
$('#adv .prize').addEventListener('pointerdown', () => part('prize').classList.remove('on'));
magicFinger(advEl, 'button, .hud, .adv-map, .prize, .snowman, .rainbow, .friends, .goal');

// Handle for automated checks.
window.__app = { state, ADVENTURES, GAMES, SONGS, PATH, startAdventure, startGame, startPractice, leaveAdventure, openMap, openWords, openLibrary, say, missing,
  manifest: () => manifest, get run() { return run; }, level };
