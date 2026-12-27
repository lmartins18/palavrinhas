// Palavrinhas: every word and every sentence Pipo says. Shared by the game (index.html) and by
// tools/make_voice.py, which records each sentence once with a natural Portugal Portuguese voice.

// g: grammatical gender (m/f), pl: plural for counting, plural: the word itself is plural,
// bare: said without an article (numbers).
const CATEGORIES = [
  { id: 'animais', name: 'Animais', icon: '🐶', items: [
    { e: '🐶', pt: 'cão', g: 'm', pl: 'cães', en: 'dog', sound: 'Ão, ão!' },
    { e: '🐱', pt: 'gato', g: 'm', pl: 'gatos', en: 'cat', sound: 'Miau!' },
    { e: '🐮', pt: 'vaca', g: 'f', pl: 'vacas', en: 'cow', sound: 'Muuu!' },
    { e: '🦆', pt: 'pato', g: 'm', pl: 'patos', en: 'duck', sound: 'Quá, quá!' },
    { e: '🐷', pt: 'porco', g: 'm', pl: 'porcos', en: 'pig', sound: 'Oinc, oinc!' },
    { e: '🐴', pt: 'cavalo', g: 'm', pl: 'cavalos', en: 'horse', sound: 'Hiii!' },
    { e: '🐑', pt: 'ovelha', g: 'f', pl: 'ovelhas', en: 'sheep', sound: 'Méééé!' },
    { e: '🐔', pt: 'galinha', g: 'f', pl: 'galinhas', en: 'hen', sound: 'Có, có, có!' },
    { e: '🐟', pt: 'peixe', g: 'm', pl: 'peixes', en: 'fish' },
    { e: '🐦', pt: 'pássaro', g: 'm', pl: 'pássaros', en: 'bird', sound: 'Piu, piu!' },
    { e: '🦁', pt: 'leão', g: 'm', en: 'lion', sound: 'Rrroar!' },
    { e: '🐘', pt: 'elefante', g: 'm', en: 'elephant' },
  ]},
  { id: 'comida', name: 'Comida', icon: '🍎', items: [
    { e: '🍎', pt: 'maçã', g: 'f', pl: 'maçãs', en: 'apple' },
    { e: '🍌', pt: 'banana', g: 'f', pl: 'bananas', en: 'banana' },
    { e: '🍓', pt: 'morango', g: 'm', pl: 'morangos', en: 'strawberry' },
    { e: '🍊', pt: 'laranja', g: 'f', pl: 'laranjas', en: 'orange' },
    { e: '🍞', pt: 'pão', g: 'm', en: 'bread' },
    { e: '🥛', pt: 'leite', g: 'm', en: 'milk' },
    { e: '💧', pt: 'água', g: 'f', en: 'water' },
    { e: '🍰', pt: 'bolo', g: 'm', pl: 'bolos', en: 'cake' },
    { e: '🧀', pt: 'queijo', g: 'm', en: 'cheese' },
    { e: '🥚', pt: 'ovo', g: 'm', pl: 'ovos', en: 'egg' },
  ]},
  { id: 'transportes', name: 'Transportes', icon: '🚗', items: [
    { e: '🚗', pt: 'carro', g: 'm', pl: 'carros', en: 'car', sound: 'Pi, pi!' },
    { e: '🚌', pt: 'autocarro', g: 'm', en: 'bus' },
    { e: '🚂', pt: 'comboio', g: 'm', en: 'train', sound: 'Pouca-terra, pouca-terra!' },
    { e: '✈️', pt: 'avião', g: 'm', en: 'plane' },
    { e: '⛵', pt: 'barco', g: 'm', pl: 'barcos', en: 'boat' },
    { e: '🚲', pt: 'bicicleta', g: 'f', en: 'bike' },
    { e: '🏍️', pt: 'mota', g: 'f', en: 'motorbike', sound: 'Vrum, vrum!' },
    { e: '🚚', pt: 'camião', g: 'm', en: 'truck' },
  ]},
  { id: 'familia', name: 'Família', icon: '👪', items: [
    { e: '👩', pt: 'mãe', g: 'f', en: 'mommy' },
    { e: '👨', pt: 'pai', g: 'm', en: 'daddy' },
    { e: '👵', pt: 'avó', g: 'f', en: 'grandma' },
    { e: '👴', pt: 'avô', g: 'm', en: 'grandpa' },
    { e: '👶', pt: 'bebé', g: 'm', en: 'baby' },
  ]},
  { id: 'corpo', name: 'O meu corpo', icon: '👀', items: [
    { e: '👀', pt: 'olhos', g: 'm', plural: true, en: 'eyes' },
    { e: '👃', pt: 'nariz', g: 'm', en: 'nose' },
    { e: '👄', pt: 'boca', g: 'f', en: 'mouth' },
    { e: '👂', pt: 'orelha', g: 'f', en: 'ear' },
    { e: '✋', pt: 'mão', g: 'f', en: 'hand' },
    { e: '🦶', pt: 'pé', g: 'm', en: 'foot' },
    { e: '🦷', pt: 'dente', g: 'm', en: 'tooth' },
  ]},
  { id: 'cores', name: 'Cores', icon: '🌈', exploreOnly: true, items: [] },
];
const COLOURS = [
  { pt: 'vermelho', en: 'red', c: '#ef4444' },
  { pt: 'azul', en: 'blue', c: '#3b82f6' },
  { pt: 'amarelo', en: 'yellow', c: '#facc15' },
  { pt: 'verde', en: 'green', c: '#22c55e' },
  { pt: 'laranja', en: 'orange', c: '#fb923c' },
  { pt: 'roxo', en: 'purple', c: '#a855f7' },
  { pt: 'cor-de-rosa', en: 'pink', c: '#f472b6' },
  { pt: 'castanho', en: 'brown', c: '#a16207' },
];
CATEGORIES.find(c => c.id === 'cores').items = COLOURS.map(c => ({ ...c, g: 'm', colour: true }));

const PRAISE = ['Muito bem!', 'Boa!', 'Fantástico!', 'Excelente!', 'Isso mesmo!', 'Que bom!'];
const NUM = { m: ['um', 'dois', 'três', 'quatro', 'cinco'], f: ['uma', 'duas', 'três', 'quatro', 'cinco'] };
// Bonus stickers won in the free-play rooms (drawings in art/*.js).
const STICKERS = ['borboleta', 'girassol', 'ursinho', 'peixe', 'sapo', 'coruja', 'pinguim', 'abelha', 'cogumelo', 'concha', 'helicóptero', 'gaivota', 'tulipa', 'morango', 'pato-borracha', 'estrela'];

const article = it => it.plural ? (it.g === 'f' ? 'as' : 'os') : (it.g === 'f' ? 'a' : 'o');
const withArticle = it => `${article(it)} ${it.pt}`;
const cap = s => s[0].toUpperCase() + s.slice(1);

// Every sentence the game says is built here, so the recordings and the game always match.
const SAY = {
  hello: 'Olá! Eu sou o Pipo.',
  play: 'Vamos brincar?',
  what: 'O que queres fazer?',
  choose: 'Escolhe!',
  chooseFind: 'Onde está? Escolhe!',
  tapEach: 'Toca em cada um!',
  tap: 'Toca!',
  sticker: 'Ganhaste um autocolante!',
  test: 'Olá! Eu sou o Pipo. O cão faz ão, ão!',
  goWhere: 'Onde vamos brincar?',
  tickle: 'Faz-me cócegas!',
  dance: 'Vamos dançar!',
  yum: 'Nham, nham!',
  noThanks: 'Não, obrigado!',
  hungry: 'Tenho fome!',
  name: it => it.colour || it.bare ? it.pt : withArticle(it),
  sound: it => it.sound ? `${it.plural ? 'Fazem' : 'Faz'} ${it.sound}` : null,
  where: it => it.plural ? `Onde estão ${withArticle(it)}?` : `Onde está ${withArticle(it)}?`,
  thatIs: it => it.plural ? `Isso são ${withArticle(it)}!` : `Isso é ${withArticle(it)}!`,
  colour: col => `${cap(col.pt)}!`,
  popAsk: col => `Rebenta o balão ${col.pt}!`,
  popRight: col => `O balão ${col.pt}!`,
  countAsk: it => `Vamos contar ${it.g === 'f' ? 'as' : 'os'} ${it.pl}!`,
  number: (it, i) => NUM[it.g][i],
  countTotal: (it, n) => `São ${NUM[it.g][n - 1]} ${it.pl}!`,
  book: n => n ? `Tens ${n === 1 ? 'um autocolante' : `${n} autocolantes`}!` : 'A tua caderneta. Vamos ganhar autocolantes!',
};

// Scenes (scenes/*.js) register themselves here. Each one lists every sentence it can say in
// `phrases`, as strings or [text, 'en'] pairs, so the recording script records them too. Words in
// `words` ({pt, g, en, sound}) get their name, sound, "Onde está…?" and "Isso é…!" recorded.
const SCENES = [];
function registerScene(scene) { SCENES.push(scene); }

// Everything that can be said, as [text, lang] pairs, for tools/make_voice.py.
function allPhrases() {
  const out = new Map();
  const add = (text, lang = 'pt') => { if (text) out.set(`${lang}:${text}`, [text, lang]); };
  Object.values(SAY).filter(v => typeof v === 'string').forEach(text => add(text));
  PRAISE.forEach(text => add(text));
  for (const scene of SCENES) {
    add(scene.name);
    if (scene.intro) scene.intro.forEach(p => Array.isArray(p) ? add(p[0], p[1]) : add(p));
    for (const p of scene.phrases || []) Array.isArray(p) ? add(p[0], p[1]) : add(p);
    for (const it of scene.words || []) {
      add(SAY.name(it)); add(it.en, 'en'); add(SAY.sound(it)); add(SAY.where(it)); add(SAY.thatIs(it));
    }
  }
  for (const cat of CATEGORIES) {
    add(cat.name);
    for (const it of cat.items) {
      add(SAY.name(it));
      add(it.en, 'en');
      if (it.colour) {
        add(SAY.colour(it)); add(SAY.popAsk(it)); add(SAY.popRight(it));
        continue;
      }
      add(SAY.sound(it)); add(SAY.where(it)); add(SAY.thatIs(it));
      if (it.pl) {
        add(SAY.countAsk(it));
        for (let n = 1; n <= 5; n++) {
          add(SAY.number(it, n - 1));
          if (n > 1) add(SAY.countTotal(it, n));
        }
      }
    }
  }
  const adventures = typeof ADVENTURES === 'undefined' ? 0 : ADVENTURES.length;
  for (let n = 0; n <= STICKERS.length + adventures; n++) add(SAY.book(n));
  // The adventures (lessons.js) list their own sentences.
  if (typeof lessonPhrases === 'function') for (const [text, lang] of lessonPhrases()) add(text, lang);
  return [...out.values()];
}
