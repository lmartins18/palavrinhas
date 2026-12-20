// Palavrinhas adventures: the learning path. Each adventure is a short episode in the spirit of Dora:
// Pipo asks for help, the map shows three places, each place teaches a few words and then plays a
// game with them, a fox tries to swipe something on the way, and it ends with "Conseguimos!".
// The engine that plays these is adventure.js; tools/make_voice.py records every line listed here.

// A line Pipo says in English when he is teaching in English (the default), or in Portuguese when
// the grown-ups choose "only Portuguese". Plain strings are always Portuguese: the words, the
// questions and the praise are what the child is learning. EN() lines are only said in English.
const L = (en, pt) => ({ en, pt });
const EN = en => ({ en, pt: null });

// ---------- Words ----------
const WORDS = {};
const def = it => { it.id = it.id || it.pt; WORDS[it.id] = it; return it; };
const word = id => WORDS[id];
const fromCategory = (cat, pt) => CATEGORIES.find(c => c.id === cat).items.find(it => it.pt === pt);

[['animais', ['vaca', 'porco', 'ovelha', 'cavalo', 'pato', 'galinha', 'cão', 'gato']],
 ['comida', ['maçã', 'banana', 'pão', 'leite', 'água', 'bolo']],
 ['transportes', ['carro', 'autocarro', 'comboio', 'bicicleta', 'barco', 'avião']],
 ['familia', ['mãe', 'pai', 'avó', 'avô', 'bebé']],
 ['corpo', ['olhos', 'nariz', 'boca']],
 ['cores', ['vermelho', 'amarelo', 'azul', 'verde', 'laranja', 'roxo', 'cor-de-rosa']],
].forEach(([cat, ids]) => ids.forEach(pt => def(fromCategory(cat, pt))));
['carro', 'autocarro', 'comboio', 'bicicleta', 'barco', 'avião'].forEach(id => { WORDS[id].vehicle = true; });
['mãe', 'pai', 'avó', 'avô', 'bebé'].forEach(id => { WORDS[id].person = true; });

[
  // Story things
  { pt: 'patinho', g: 'm', en: 'little duck', sound: 'Piu, piu!' },
  { pt: 'raposa', g: 'f', en: 'fox' },
  { pt: 'mapa', g: 'm', en: 'map' },
  { pt: 'cesto', g: 'm', en: 'basket' },
  { pt: 'coelho', g: 'm', en: 'bunny' },
  { pt: 'urso', g: 'm', en: 'bear' },
  { pt: 'tintas', g: 'f', plural: true, en: 'paints' },
  { pt: 'arco-íris', g: 'm', en: 'rainbow' },
  { pt: 'balão', g: 'm', pl: 'balões', en: 'balloon' },
  { pt: 'boneco de neve', g: 'm', en: 'snowman' },
  { pt: 'cachecol', g: 'm', en: 'scarf' },
  { pt: 'presente', g: 'm', en: 'present' },
  { pt: 'vela', g: 'f', pl: 'velas', en: 'candle' },
  { pt: 'ursinho', g: 'm', en: 'teddy' },
  { pt: 'ramo de flores', g: 'm', en: 'flowers' },
  { pt: 'bolachas', g: 'f', plural: true, en: 'cookies' },
  // Words the adventures teach
  { pt: 'mãos', g: 'f', plural: true, en: 'hands' },
  { pt: 'pés', g: 'm', plural: true, en: 'feet' },
  { pt: 'um', n: 1, bare: true, en: 'one' },
  { pt: 'dois', n: 2, bare: true, en: 'two' },
  { pt: 'três', n: 3, bare: true, en: 'three' },
  { pt: 'quatro', n: 4, bare: true, en: 'four' },
  { pt: 'cinco', n: 5, bare: true, en: 'five' },
  { pt: 'escova de dentes', g: 'f', en: 'toothbrush' },
  { pt: 'dentes', g: 'm', plural: true, en: 'teeth' },
  { pt: 'cama', g: 'f', en: 'bed' },
  { pt: 'livro', g: 'm', en: 'book' },
  { pt: 'lua', g: 'f', en: 'moon' },
  { pt: 'estrela', g: 'f', pl: 'estrelas', en: 'star' },
  // Places on the map
  { pt: 'árvore', g: 'f', en: 'tree', place: true },
  { pt: 'ponte', g: 'f', en: 'bridge', place: true },
  { pt: 'lago', g: 'm', en: 'pond', place: true },
  { pt: 'loja', g: 'f', en: 'shop', place: true },
  { pt: 'parque', g: 'm', en: 'park', place: true },
  { pt: 'flores', g: 'f', plural: true, en: 'flowers', place: true },
  { pt: 'mar', g: 'm', en: 'sea', place: true },
  { pt: 'floresta', g: 'f', en: 'forest', place: true },
  { pt: 'jardim', g: 'm', en: 'garden', place: true },
  { pt: 'casa', g: 'f', en: 'house', place: true },
  { pt: 'gelo', g: 'm', en: 'ice', place: true },
  { pt: 'cozinha', g: 'f', en: 'kitchen', place: true },
  { pt: 'festa', g: 'f', en: 'party', place: true },
  { pt: 'rua', g: 'f', en: 'street', place: true },
  { pt: 'estação', g: 'f', en: 'station', place: true },
  { pt: 'sala', g: 'f', en: 'living room', place: true },
  { pt: 'quarto', g: 'm', en: 'bedroom', place: true },
  { pt: 'casa de banho', g: 'f', en: 'bathroom', place: true },
  { pt: 'janela', g: 'f', en: 'window', place: true },
].forEach(def);

// ---------- What Pipo says in every adventure ----------
const LINES = {
  hi: 'Olá!',
  itsMe: L("It's me, Pipo!", 'Sou eu, o Pipo!'),
  adventure: L("Let's go on an adventure!", 'Vamos à aventura!'),
  newAdventure: L('A new adventure!', 'Uma nova aventura!'),
  firstThis: L("Let's do this one first!", 'Primeiro, esta!'),
  allDone: L('You finished every adventure!', 'Fizeste todas as aventuras!'),
  help: L('Will you help me?', 'Ajudas-me?'),
  great: 'Boa!',
  go: 'Vamos!',
  carryOn: L("Let's keep going!", 'Vamos continuar!'),
  remember: L('Do you remember these words?', 'Lembras-te destas palavras?'),
  askMap: L("Which way do we go? Let's ask the map!", 'Por onde vamos? Vamos perguntar ao mapa!'),
  sayMap: L('Say it with me!', 'Diz: Mapa!'),
  mapa: 'Mapa!',
  first: L('First...', 'Primeiro...'),
  then: L('Then...', 'Depois...'),
  last: L('And at the end...', 'E no fim...'),
  look: 'Olha!',
  sayWith: L('Say it with me!', 'Diz comigo!'),
  tapIt: L('Tap it!', 'Toca!'),
  tapEach: L('Tap each one!', 'Toca em cada um!'),
  findIt: L('Can you find it?', 'Consegues encontrar?'),
  popIntro: L("Let's pop the balloons!", 'Vamos rebentar os balões!'),
  giveIntro: L('Our friends are hungry! Give them what they want.', 'Os amigos têm fome! Dá-lhes o que querem.'),
  buildIntro: L("Let's give him a face!", 'Vamos fazer-lhe a cara!'),
  paintIntro: L("Let's paint the rainbow!", 'Vamos pintar o arco-íris!'),
  peekIntro: L('Tap to peek behind!', 'Toca para espreitar!'),
  doIntro: L('Do it with Pipo!', 'Faz como o Pipo!'),
  foxOh: L('Oh no! The fox!', 'Oh não! A raposa!'),
  foxSay: L('Tap the fox and say:', 'Toca na raposa e diz: Raposa, não!'),
  foxNo: 'Raposa, não!',
  foxBolas: 'Oh, bolas!',
  foxGone: L('We stopped the fox!', 'A raposa foi-se embora!'),
  did: 'Conseguimos!',
  didEn: EN('We did it!'),
  hooray: 'Viva!',
  recap: L('Look at all the words you learned!', 'Olha as palavras que aprendeste!'),
  bye: L('See you next time!', 'Até à próxima!'),
  practise: L("Let's practice our words!", 'Vamos treinar as palavras!'),
  needAdventure: L("Let's go on an adventure first!", 'Primeiro, vamos à aventura!'),
  yourWords: L('Your words! Tap one to hear it.', 'As tuas palavras! Toca para ouvir.'),
  exclaim: it => `${cap(SAY.name(it))}!`,
  showMe: it => `Mostra-me ${it.pt}!`,
  ride: it => `Vamos de ${it.pt}!`,
  wants: (who, it) => `${cap(withArticle(who))} quer ${withArticle(it)}!`,
  hello: it => `Olá, ${it.pt}!`,
};

// Things to do along with Pipo, out loud and with the whole body. `art` is the picture shown.
const DO = {
  palmas: { art: 'mãos', move: 'clap', pt: 'Bate palmas!', en: 'Clap your hands!' },
  pes: { art: 'pés', move: 'stomp', pt: 'Bate os pés!', en: 'Stomp your feet!' },
  maos: { art: 'mãos', move: 'wave', pt: 'Abana as mãos!', en: 'Wave your hands!' },
  nariz: { art: 'nariz', move: 'nod', pt: 'Toca no nariz!', en: 'Touch your nose!' },
  boca: { art: 'boca', move: 'nod', pt: 'Abre a boca!', en: 'Open your mouth!' },
  olhos: { art: 'olhos', move: 'sleep', pt: 'Fecha os olhos!', en: 'Close your eyes!' },
  dentes: { art: 'escova de dentes', move: 'wave', pt: 'Lava os dentes!', en: 'Brush your teeth!' },
  sopra: { art: 'vela', move: 'blow', pt: 'Sopra as velas!', en: 'Blow out the candles!' },
};

// ---------- The adventures, in the order they unlock ----------
// `icon` is the picture on the map and the sticker it wins, `hero` is what Pipo carries along (and
// the fox tries to swipe), `goal` is who or what is waiting at the end.
// A stop is a place on the map, the world it is drawn in, and the steps played there:
//   meet   introduce new words: look, say it together, then tap it
//   find   "Onde está…?" rounds; skin 'stone' for stepping stones, many: an emoji to count in cards
//   count  tap each one while Pipo counts
//   pop    pop the balloon of the colour Pipo asks for
//   give   feed each friend what they ask for
//   build  put the face on the snowman
//   paint  bring each colour back to the rainbow
//   peek   hide and seek behind trees or doors
//   ride   hop on a vehicle and go
//   act    do it with Pipo (clap, stomp, blow…)
const ADVENTURES = [
  {
    id: 'patinho', title: 'O patinho perdido', colour: '#ffb800', icon: 'patinho',
    hero: 'patinho', goal: 'pato', mapDecor: ['vaca', 'girassol'],
    story: [
      L('Oh no! The little duck is lost!', 'Oh não! O patinho perdeu-se!'),
      L('He wants his mommy.', 'Ele quer a mamã.'),
      L('His mommy is at the pond.', 'A mamã está no lago.'),
    ],
    stops: [
      { place: 'árvore', world: 'meadow', steps: [
        { do: 'meet', words: ['vaca', 'porco', 'ovelha'] },
        { do: 'find', words: ['vaca', 'porco', 'ovelha'], rounds: 3 },
      ] },
      { place: 'ponte', world: 'river',
        say: [L('Oh no! The bridge is broken!', 'Oh não! A ponte está partida!'), L("Let's jump across the stones!", 'Vamos saltar pelas pedras!')],
        steps: [
          { do: 'meet', words: ['cavalo'] },
          { do: 'find', skin: 'stone', words: ['vaca', 'porco', 'ovelha', 'cavalo'], rounds: 3, choices: 2 },
        ] },
      { place: 'lago', world: 'pond', steps: [
        { do: 'meet', words: ['pato'] },
        { do: 'count', word: 'pato', n: 3, y: 74 },
      ] },
    ],
    fox: L('The fox wants the little duck!', 'A raposa quer o patinho!'),
    end: [L('The little duck found his mommy!', 'O patinho encontrou a mamã!')],
  },
  {
    id: 'piquenique', title: 'O piquenique', colour: '#ff5a5f', icon: 'cesto',
    hero: 'cesto', goal: 'bolo', mapDecor: ['maçã', 'coelho'],
    story: [
      L("It's picnic day!", 'Hoje há piquenique!'),
      L('Our friends are hungry.', 'Os nossos amigos têm fome.'),
      L("Let's fill the basket with food!", 'Vamos encher o cesto!'),
    ],
    stops: [
      { place: 'árvore', world: 'orchard', steps: [
        { do: 'meet', words: ['maçã', 'banana'] },
        { do: 'find', words: ['maçã', 'banana'], rounds: 2, choices: 2, into: 'hero' },
      ] },
      { place: 'loja', world: 'shop', steps: [
        { do: 'meet', words: ['pão', 'leite', 'água'] },
        { do: 'find', words: ['maçã', 'banana', 'pão', 'leite', 'água'], targets: ['pão', 'leite', 'água'], into: 'hero' },
      ] },
      { place: 'parque', world: 'park', steps: [
        { do: 'give', friends: ['coelho', 'urso'], words: ['maçã', 'banana', 'pão', 'leite', 'água'],
          rounds: [['coelho', 'maçã'], ['urso', 'pão'], ['coelho', 'banana'], ['urso', 'leite']] },
        { do: 'meet', words: ['bolo'], say: [L('Surprise!', 'Surpresa!')] },
      ] },
    ],
    fox: L('The fox wants our basket!', 'A raposa quer o nosso cesto!'),
    end: [L('What a yummy picnic!', 'Que piquenique tão bom!'), 'Nham, nham!'],
  },
  {
    id: 'cores', title: 'As cores do arco-íris', colour: '#a855f7', icon: 'arco-íris',
    hero: 'tintas', goal: 'arco-íris', mapDecor: ['tintas', 'tulipa'],
    story: [
      L('Oh no! The rainbow lost its colors!', 'Oh não! O arco-íris perdeu as cores!'),
      L("Let's paint it with our paints!", 'Vamos pintá-lo com as nossas tintas!'),
    ],
    stops: [
      { place: 'flores', world: 'flowers', steps: [
        { do: 'meet', words: ['vermelho', 'amarelo'] },
        { do: 'pop', words: ['vermelho', 'amarelo'], rounds: 3 },
      ] },
      { place: 'mar', world: 'sea', steps: [
        { do: 'meet', words: ['azul'] },
        { do: 'find', words: ['vermelho', 'amarelo', 'azul'], rounds: 3 },
      ] },
      { place: 'floresta', world: 'forest', steps: [
        { do: 'meet', words: ['verde'] },
        { do: 'paint', words: ['vermelho', 'amarelo', 'verde', 'azul'] },
      ] },
    ],
    fox: L('The fox wants our paints!', 'A raposa quer as nossas tintas!'),
    end: [L('The rainbow has its colors back!', 'O arco-íris já tem cores!')],
  },
  {
    id: 'neve', title: 'O boneco de neve', colour: '#2fa8e8', icon: 'boneco de neve',
    hero: 'cachecol', goal: 'boneco de neve', mapDecor: ['pinheiro-neve', 'pinguim'],
    story: [
      L('Look! Snow!', 'Olha! Neve!'),
      L("Let's make a snowman!", 'Vamos fazer um boneco de neve!'),
      L('And we brought him a scarf!', 'E trouxemos-lhe um cachecol!'),
    ],
    stops: [
      { place: 'jardim', world: 'snow', say: [L('But he has no face!', 'Mas ele não tem cara!')], steps: [
        { do: 'meet', words: ['olhos', 'nariz', 'boca'] },
        { do: 'build', words: ['olhos', 'nariz', 'boca'] },
      ] },
      { place: 'casa', world: 'house', say: [L("Brrr! It's cold! Let's warm up!", 'Brrr! Está frio! Vamos aquecer!')], steps: [
        { do: 'meet', words: ['mãos', 'pés'] },
        { do: 'act', acts: ['palmas', 'pes', 'maos', 'nariz'] },
      ] },
      { place: 'gelo', world: 'ice', steps: [
        { do: 'find', words: ['olhos', 'nariz', 'boca', 'mãos', 'pés'], rounds: 3 },
      ] },
    ],
    fox: L("The fox wants the snowman's scarf!", 'A raposa quer o cachecol!'),
    end: [L('What a happy snowman!', 'Que boneco de neve tão feliz!')],
  },
  {
    id: 'festa', title: 'A festa de anos', colour: '#ff8a00', icon: 'bolo',
    hero: 'presente', goal: 'ursinho', mapDecor: ['balão', 'presente'], song: 'parabens',
    story: [
      L("It's Teddy's birthday!", 'Hoje o ursinho faz anos!'),
      L("Let's get the party ready!", 'Vamos preparar a festa!'),
    ],
    stops: [
      { place: 'loja', world: 'shop', steps: [
        { do: 'meet', words: ['um', 'dois', 'três'] },
        { do: 'count', word: 'balão', n: 3, y: 48 },
      ] },
      { place: 'cozinha', world: 'kitchen', say: [L('A birthday cake!', 'Um bolo de anos!')], steps: [
        { do: 'meet', words: ['quatro', 'cinco'] },
        { do: 'count', word: 'vela', n: 5, cake: true },
        { do: 'act', acts: ['sopra'] },
      ] },
      { place: 'festa', world: 'party', steps: [
        { do: 'find', words: ['um', 'dois', 'três', 'quatro', 'cinco'], targets: ['dois', 'três', 'cinco'], many: '🎁' },
      ] },
    ],
    fox: L("The fox wants Teddy's present!", 'A raposa quer o presente!'),
    end: [L('Happy birthday, Teddy!', 'Parabéns, ursinho!')],
  },
  {
    id: 'avo', title: 'Vamos visitar a avó', colour: '#22b55a', icon: 'comboio',
    hero: 'ramo de flores', goal: 'avó', mapDecor: ['autocarro', 'barco'],
    story: [
      L("Let's visit Grandma!", 'Vamos visitar a avó!'),
      L('Her house is far, far away.', 'A casa dela é muito longe.'),
      L("We'll take her some flowers.", 'Vamos levar-lhe um ramo de flores.'),
    ],
    stops: [
      { place: 'rua', world: 'town', steps: [
        { do: 'meet', words: ['carro', 'autocarro'] },
        { do: 'find', words: ['carro', 'autocarro'], rounds: 2, choices: 2 },
        { do: 'ride', word: 'autocarro' },
      ] },
      { place: 'estação', world: 'station', steps: [
        { do: 'meet', words: ['comboio', 'bicicleta'] },
        { do: 'find', words: ['carro', 'autocarro', 'comboio', 'bicicleta'], rounds: 3 },
        { do: 'ride', word: 'comboio' },
      ] },
      { place: 'mar', world: 'sea', steps: [
        { do: 'meet', words: ['barco', 'avião'] },
        { do: 'find', words: ['carro', 'autocarro', 'comboio', 'bicicleta', 'barco', 'avião'], targets: ['barco', 'avião', 'bicicleta'] },
        { do: 'ride', word: 'barco', y: 58 },
      ] },
    ],
    fox: L("The fox wants Grandma's flowers!", 'A raposa quer as flores da avó!'),
    end: [L("We made it to Grandma's house!", 'Chegámos a casa da avó!'), 'Olá, avó!'],
  },
  {
    id: 'escondidas', title: 'Às escondidas', colour: '#ff2d6f', icon: 'avó',
    hero: 'bolachas', goal: 'bebé', mapDecor: ['arbusto', 'casinha'],
    story: [
      L("We're at Grandma's house!", 'Estamos em casa da avó!'),
      L('Everybody is hiding.', 'Estão todos escondidos.'),
      L("Let's play hide and seek!", 'Vamos brincar às escondidas!'),
    ],
    stops: [
      { place: 'jardim', world: 'garden', steps: [
        { do: 'meet', words: ['mãe', 'pai'] },
        { do: 'peek', words: ['mãe', 'pai'], extra: ['cão', 'gato'], cover: 'arbusto' },
      ] },
      { place: 'sala', world: 'house', steps: [
        { do: 'meet', words: ['avó', 'avô'] },
        { do: 'peek', words: ['avó', 'avô'], extra: ['mãe', 'pai', 'gato'], cover: 'porta' },
      ] },
      { place: 'quarto', world: 'bedroom', steps: [
        { do: 'meet', words: ['bebé'] },
        { do: 'find', words: ['mãe', 'pai', 'avó', 'avô', 'bebé'], rounds: 3 },
      ] },
    ],
    fox: L("The fox wants Grandma's cookies!", 'A raposa quer as bolachas da avó!'),
    end: [L('We found everybody!', 'Encontrámos toda a gente!'), 'Beijinhos!'],
  },
  {
    id: 'noite', title: 'Boa noite, Pipo', colour: '#5b5bd6', icon: 'lua',
    hero: 'ursinho', goal: 'lua', mapDecor: ['estrela', 'coruja'], calm: true,
    story: [
      L("It's getting dark.", 'Está a ficar escuro.'),
      L('Pipo is sleepy!', 'O Pipo tem sono!'),
      L("Let's get ready for bed!", 'Vamos para a cama!'),
    ],
    stops: [
      { place: 'casa de banho', world: 'bathroom', steps: [
        { do: 'meet', words: ['escova de dentes', 'dentes'] },
        { do: 'act', acts: ['dentes'] },
      ] },
      { place: 'quarto', world: 'bedroom', steps: [
        { do: 'meet', words: ['cama', 'livro'] },
        { do: 'find', words: ['escova de dentes', 'dentes', 'cama', 'livro'], targets: ['livro', 'cama', 'dentes'] },
      ] },
      { place: 'janela', world: 'night', steps: [
        { do: 'meet', words: ['lua', 'estrela'] },
        { do: 'count', word: 'estrela', n: 5, y: 40 },
        { do: 'act', acts: ['olhos'] },
      ] },
    ],
    fox: L("The fox wants Pipo's teddy!", 'A raposa quer o ursinho do Pipo!'),
    end: [L('Good night, Pipo!', 'Boa noite, Pipo!'), L('Sleep tight!', 'Dorme bem!')],
  },
];

// The words an adventure teaches, in order.
const taught = a => [...new Set(a.stops.flatMap(s => s.steps.filter(st => st.do === 'meet').flatMap(st => st.words)))];

// Everything the adventures can say, as [text, lang] pairs, for tools/make_voice.py.
function lessonPhrases() {
  const out = [];
  const add = line => {
    if (!line) return;
    if (typeof line === 'string') out.push([line, 'pt']);
    else if (Array.isArray(line)) out.push(line);
    else { if (line.en) out.push([line.en, 'en']); if (line.pt) out.push([line.pt, 'pt']); }
  };
  Object.values(LINES).forEach(v => typeof v !== 'function' && add(v));
  Object.values(DO).forEach(d => { add(d.pt); add([d.en, 'en']); });
  for (const it of Object.values(WORDS)) {
    add(LINES.exclaim(it)); add([it.en, 'en']); add(SAY.sound(it));
    if (it.colour) { add(SAY.where(it)); add(SAY.popAsk(it)); add(SAY.popRight(it)); }
    else if (it.n) add(LINES.showMe(it));
    else if (!it.place) { add(SAY.where(it)); add(SAY.thatIs(it)); }
    if (it.vehicle) add(LINES.ride(it));
    if (it.person) add(LINES.hello(it));
    if (it.pl) {
      add(SAY.countAsk(it));
      for (let n = 1; n <= 5; n++) { add(SAY.number(it, n - 1)); if (n > 1) add(SAY.countTotal(it, n)); }
    }
  }
  for (const a of ADVENTURES) {
    add(a.title); a.story.forEach(add); a.end.forEach(add); add(a.fox);
    for (const stop of a.stops) {
      (stop.say || []).forEach(add);
      for (const step of stop.steps) {
        (step.say || []).forEach(add);
        if (step.do === 'give') step.rounds.forEach(([who, it]) => add(LINES.wants(word(who), word(it))));
      }
    }
  }
  return out;
}
