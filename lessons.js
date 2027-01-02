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
  // Season 2: doing words, little phrases and feelings. They aren't things, so `idea` stops Pipo asking
  // "Onde está…?" about them, and `ask` is the question he asks instead. `move` is what Pipo does.
  { pt: 'salta', en: 'jump', bare: true, idea: true, move: 'jump', ask: L('Who is jumping?', 'Quem está a saltar?') },
  { pt: 'dança', en: 'dance', bare: true, idea: true, move: 'dance', ask: L('Who is dancing?', 'Quem está a dançar?') },
  { pt: 'corre', en: 'run', bare: true, idea: true, move: 'run', ask: L('Who is running?', 'Quem está a correr?') },
  { pt: 'dorme', en: 'sleep', bare: true, idea: true, move: 'sleep', ask: L('Who is sleeping?', 'Quem está a dormir?') },
  { pt: 'come', en: 'eat', bare: true, idea: true, move: 'eat', ask: L('Who is eating?', 'Quem está a comer?') },
  { pt: 'mais', en: 'more', bare: true, idea: true },
  { pt: 'acabou', en: 'all gone', bare: true, idea: true },
  { pt: 'por favor', en: 'please', bare: true, idea: true },
  { pt: 'obrigado', en: 'thank you', bare: true, idea: true },
  { pt: 'contente', en: 'happy', bare: true, idea: true, ask: L('Who is happy?', 'Quem está contente?') },
  { pt: 'triste', en: 'sad', bare: true, idea: true, ask: L('Who is sad?', 'Quem está triste?') },
  { pt: 'zangado', en: 'cross', bare: true, idea: true, ask: L('Who is cross?', 'Quem está zangado?') },
  { pt: 'cansado', en: 'tired', bare: true, idea: true, ask: L('Who is tired?', 'Quem está cansado?') },
  // A day in Lisbon
  { pt: 'elétrico', g: 'm', en: 'tram', vehicle: true, sound: 'Tlim, tlim!' },
  { pt: 'gaivota', g: 'f', pl: 'gaivotas', en: 'seagull' },
  { pt: 'pastel de nata', g: 'm', en: 'custard tart' },
  { pt: 'castelo de areia', g: 'm', en: 'sandcastle' },
  { pt: 'balde', g: 'm', en: 'bucket' },
  { id: 'lisboa', pt: 'Lisboa', bare: true, en: 'Lisbon', place: true },
  { pt: 'praia', g: 'f', en: 'beach', place: true },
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
  yourTurn: L('Your turn! Say it!', 'Agora tu! Diz!'),
  songSoon: L("This song isn't ready yet.", 'Esta canção ainda não está pronta.'),
  library: L('What shall we play?', 'O que vamos fazer?'),
  songs: 'Canções!',
  games: 'Jogos!',
  stories: 'Histórias!',
  rooms: 'Brincar!',
  // Season 2
  pipoDoes: L('Tap it, and Pipo does it!', 'Toca, e o Pipo faz!'),
  youToo: L('Now you!', 'Agora tu!'),
  bossIntro: L('You tell Pipo what to do!', 'Agora mandas tu no Pipo!'),
  bossPick: L('What should Pipo do?', 'O que faz o Pipo?'),
  danceIntro: L("Dance party! Do what Pipo does!", 'Festa da dança! Faz como o Pipo!'),
  sayMore: L('Say: more!', 'Diz: mais!'),
  moreYum: L('More cookies!', 'Mais bolachas!'),
  moreBubbles: L('More bubbles!', 'Mais bolhas!'),
  bubbleIntro: L("Pipo is blowing bubbles!", 'O Pipo vai fazer bolhas!'),
  politeIntro: L('Our friends are asking nicely.', 'Os amigos pedem com jeitinho.'),
  hug: L("Let's give a hug! Tap!", 'Vamos dar um abraço! Toca!'),
  exclaim: it => `${cap(SAY.name(it))}!`,
  showMe: it => `Mostra-me ${it.pt}!`,
  ride: it => `Vamos de ${it.pt}!`,
  wants: (who, it) => `${cap(withArticle(who))} quer ${withArticle(it)}!`,
  hello: it => `Olá, ${it.pt}!`,
  wantsMore: who => `${cap(withArticle(who))} quer mais!`,
  please: (who, it) => `${cap(it.pt)}, por favor!`,
  bossSay: it => `Pipo, ${it.pt}!`,
  feels: (who, f) => `${cap(withArticle(who))} está ${f.pt}!`,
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
  salta: { art: 'salta', move: 'jump', pt: 'Salta!', en: 'Jump!' },
  roda: { art: 'dança', move: 'dance', pt: 'Dá uma volta!', en: 'Turn around!' },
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
//   command  a doing word: say it, tap it and Pipo does it, then the child does it too
//   boss   the child picks what Pipo does
//   dance  a dance party: Pipo calls the moves
//   more   it runs out ("Acabou!") until the child asks for more, out loud or with a tap
//   polite friends ask "…, por favor!" and say "Obrigado!"
//   cheer  a friend is sad or cross until the child gives a hug
// `home` is for the grown-ups: ways to use the words at home, shown after the adventure.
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
    home: ['Name animals in his books and toys: *Olha, uma vaca!* Then ask *Onde está a vaca?* and let him point.', 'Make the sounds together: *A vaca faz mu!* *O porco faz oinc!*'],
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
    home: ['At snack time, hold up two foods and ask *Queres maçã ou banana?* Wait a moment for him to choose out loud.', 'Say the word as you hand it over: *Leite!* *Água!* *Pão!*'],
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
    home: ['Sort blocks or crayons by colour together: *Este é vermelho! Este é azul!*', 'On walks, ask *De que cor é o carro?*, and answer it yourself if he doesn\'t yet.'],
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
    home: ['At bath or dressing time: *Onde está o nariz?* and touch it together.', 'Play \'touch your…\': *olhos, nariz, boca, mãos, pés!*, faster and faster.'],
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
    home: ['Count everything out loud: stairs, grapes, socks: *um, dois, três!*', 'Hold up fingers and ask *Mostra-me dois!*'],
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
    home: ['Point out vehicles on the street: *Olha, um autocarro!* *Lá vai o comboio!*', 'With toy cars, say the word every time one moves: *O carro! Vrum!*'],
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
    home: ['Play peekaboo with family words: *Onde está a mãe? Está aqui!*', 'Look at family photos and name everyone: *a avó, o avô, o bebé.*'],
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
    home: ['Make the words part of bedtime: *Vamos lavar os dentes! Vamos para a cama!*', 'Look out of the window together: *Olha a lua! Olha as estrelas!*'],
  },
  // ---------- Season 2: doing words, little phrases, feelings and a day in Lisbon ----------
  {
    id: 'mexer', title: 'Pipo, salta!', colour: '#ff7a00', icon: 'salta',
    hero: 'balão', goal: 'urso', mapDecor: ['dança', 'tulipa'],
    story: [
      L("There's a dance party in the forest tonight!", 'Hoje há uma festa de dança na floresta!'),
      L("Pipo doesn't know any moves yet.", 'O Pipo ainda não sabe dançar.'),
      L("Let's learn them together!", 'Vamos aprender juntos!'),
    ],
    stops: [
      { place: 'parque', world: 'park', steps: [
        { do: 'command', words: ['salta', 'corre'] },
        { do: 'boss', words: ['salta', 'corre'], rounds: 3 },
      ] },
      { place: 'floresta', world: 'forest', steps: [
        { do: 'command', words: ['dança', 'dorme'] },
        { do: 'find', words: ['salta', 'corre', 'dança', 'dorme'], rounds: 3 },
      ] },
      { place: 'festa', world: 'party', steps: [
        { do: 'command', words: ['come'] },
        { do: 'boss', words: ['salta', 'corre', 'dança', 'dorme', 'come'], rounds: 4 },
        { do: 'dance', acts: ['salta', 'palmas', 'roda', 'pes', 'salta'] },
      ] },
    ],
    fox: L('The fox wants the balloon!', 'A raposa quer o balão!'),
    end: [L('Pipo can dance now!', 'O Pipo já sabe dançar!')],
    home: ["Play 'Pipo diz' (Simon says): *Salta! Corre! Dorme!*, and do it together.",
      'Say what he is doing as he does it: *Estás a saltar! Estás a correr!*'],
  },
  {
    id: 'lanche', title: 'O lanche do urso', colour: '#c9772f', icon: 'prato',
    hero: 'cesto', goal: 'urso', mapDecor: ['urso', 'bolachas'],
    story: [
      L('Bear is very hungry!', 'O urso tem muita fome!'),
      L("Let's make him a snack.", 'Vamos fazer-lhe um lanche.'),
      L('And we always ask nicely!', 'E pedimos sempre com jeitinho!'),
    ],
    stops: [
      { place: 'cozinha', world: 'kitchen', steps: [
        { do: 'meet', words: ['mais', 'acabou'] },
        { do: 'more', friend: 'urso', rounds: 3 },
      ] },
      { place: 'casa', world: 'house', steps: [
        { do: 'meet', words: ['por favor', 'obrigado'] },
        { do: 'polite', friends: ['coelho', 'urso'], words: ['maçã', 'banana', 'pão', 'bolo', 'leite'],
          rounds: [['coelho', 'maçã'], ['urso', 'bolo'], ['coelho', 'leite']] },
      ] },
      { place: 'jardim', world: 'garden', steps: [
        { do: 'more', bubbles: true, rounds: 3 },
      ] },
    ],
    fox: L("The fox wants Bear's cookies!", 'A raposa quer as bolachas do urso!'),
    end: [L('Bear is full!', 'O urso está cheio!'), 'Obrigado!'],
    home: ['At meals, pause before giving seconds and let him ask: *Mais!* Any try at the word counts.',
      'Say *por favor* and *obrigado* yourself every time you hand him something; he will copy you.'],
  },
  {
    id: 'sentir', title: 'Como te sentes?', colour: '#ff5fa2', icon: 'contente',
    hero: 'ramo de flores', goal: 'coelho', mapDecor: ['triste', 'margarida'],
    story: [
      L('Our friends are having a funny day.', 'Os nossos amigos estão com um dia esquisito.'),
      L('Some are sad, and some are cross.', 'Uns estão tristes, outros zangados.'),
      L("Let's cheer them up!", 'Vamos animá-los!'),
    ],
    stops: [
      { place: 'jardim', world: 'garden', steps: [
        { do: 'meet', words: ['contente', 'triste'] },
        { do: 'cheer', who: [['coelho', 'triste']] },
      ] },
      { place: 'floresta', world: 'forest', steps: [
        { do: 'meet', words: ['zangado', 'cansado'] },
        { do: 'find', words: ['contente', 'triste', 'zangado', 'cansado'], rounds: 3 },
        { do: 'cheer', who: [['urso', 'zangado']] },
      ] },
      { place: 'casa', world: 'house', steps: [
        { do: 'cheer', who: [['patinho', 'triste'], ['gato', 'cansado']] },
        { do: 'act', acts: ['palmas'] },
      ] },
    ],
    fox: L('The fox wants the flowers!', 'A raposa quer as flores!'),
    end: [L('Everybody is happy now!', 'Agora estão todos contentes!')],
    home: ['Name his feelings when they happen: *Estás triste? Vamos dar um abraço.*',
      'Pull faces in the mirror together: *contente, triste, zangado, cansado.*'],
  },
  {
    id: 'lisboa', title: 'Vamos a Lisboa!', colour: '#ffcf33', icon: 'elétrico',
    hero: 'balde', goal: 'castelo de areia', mapDecor: ['gaivota', 'farol'],
    story: [
      L('Grandpa is taking us to Lisbon!', 'O avô vai levar-nos a Lisboa!'),
      L("We'll ride the yellow tram,", 'Vamos andar de elétrico,'),
      L('and then go to the beach!', 'e depois vamos à praia!'),
    ],
    stops: [
      { place: 'lisboa', world: 'lisboa', steps: [
        { do: 'meet', words: ['elétrico'] },
        { do: 'ride', word: 'elétrico', y: 70 },
        { do: 'meet', words: ['pastel de nata'] },
        { do: 'give', friends: ['avô'], words: ['pastel de nata', 'maçã', 'pão'], rounds: [['avô', 'pastel de nata']] },
      ] },
      { place: 'mar', world: 'sea', steps: [
        { do: 'meet', words: ['gaivota'] },
        { do: 'count', word: 'gaivota', n: 3, y: 40 },
      ] },
      { place: 'praia', world: 'praia', steps: [
        { do: 'meet', words: ['balde', 'castelo de areia'] },
        { do: 'find', words: ['elétrico', 'pastel de nata', 'gaivota', 'balde', 'castelo de areia'], targets: ['castelo de areia', 'gaivota', 'balde'] },
      ] },
    ],
    fox: L('The fox wants our bucket!', 'A raposa quer o balde!'),
    end: [L('What a lovely day in Lisbon!', 'Que dia tão bom em Lisboa!'), 'Adeus, Lisboa!'],
    home: ['If you visit Lisbon or the seaside, use the words there: *Olha o elétrico! Uma gaivota!*',
      'Share a pastel de nata and say its name together: *pastel de nata!*'],
  },
];

// ---------- Games: a quick game with each adventure's words, on Pipo's path and in the library ----------
const GAMES = [
  { id: 'pedras', title: 'Salta nas pedras', after: 'patinho', icon: 'pedra', world: 'river', colour: '#ffb800',
    intro: L("Let's hop across the river!", 'Vamos saltar o rio!'),
    steps: [{ do: 'find', skin: 'stone', words: ['vaca', 'porco', 'ovelha', 'cavalo', 'pato'], rounds: 5, choices: 2 }] },
  { id: 'arrumar', title: 'Arruma tudo', after: 'piquenique', icon: 'cesto', world: 'orchard', colour: '#ff5a5f',
    intro: L('Food goes in the basket, animals go to the farm!', 'A comida vai para o cesto, os animais vão para a quinta!'),
    steps: [{ do: 'sort', bins: [['cesto', ['maçã', 'banana', 'pão', 'bolo']], ['cerca', ['vaca', 'porco', 'ovelha', 'pato']]] }] },
  { id: 'rebentar', title: 'Rebenta os balões', after: 'cores', icon: 'balão', world: 'flowers', colour: '#0a84ff',
    intro: L("Let's pop the balloons!", 'Vamos rebentar os balões!'),
    steps: [{ do: 'pop', words: ['vermelho', 'amarelo', 'azul', 'verde'], rounds: 5 }] },
  { id: 'boneco', title: 'A cara do boneco', after: 'neve', icon: 'boneco de neve', world: 'snow', colour: '#4aa8ff',
    intro: L("Let's build a snowman!", 'Vamos fazer um boneco de neve!'),
    steps: [{ do: 'build', words: ['olhos', 'nariz', 'boca'] }, { do: 'act', acts: ['nariz', 'palmas', 'pes'] }] },
  { id: 'velas', title: 'Sopra as velas', after: 'festa', icon: 'bolo-velas', world: 'party', colour: '#ff5fa2',
    intro: L("It's a party! Let's count!", 'É uma festa! Vamos contar!'),
    steps: [{ do: 'count', word: 'balão', n: 5, y: 48 }, { do: 'count', word: 'vela', n: 5, cake: true }, { do: 'act', acts: ['sopra'] }] },
  { id: 'viagem', title: 'Vamos viajar', after: 'avo', icon: 'comboio', world: 'station', colour: '#22b5a0',
    intro: L("All aboard! Let's go!", 'Todos a bordo! Vamos!'),
    steps: [{ do: 'find', words: ['carro', 'autocarro', 'comboio', 'bicicleta', 'barco', 'avião'], rounds: 4 }, { do: 'ride', word: 'comboio' }] },
  { id: 'esconder', title: 'Às escondidas', after: 'escondidas', icon: 'arbusto', world: 'garden', colour: '#ff2d6f',
    intro: L("Who's hiding? Let's find them!", 'Quem está escondido? Vamos procurar!'),
    steps: [{ do: 'peek', words: ['mãe', 'pai', 'bebé'], extra: ['cão', 'gato'], cover: 'arbusto' }] },
  { id: 'estrelas', title: 'Conta as estrelas', after: 'noite', icon: 'lua', world: 'night', colour: '#5b5bd6', calm: true,
    intro: L("Let's count the stars!", 'Vamos contar as estrelas!'),
    steps: [{ do: 'count', word: 'estrela', n: 5, y: 40 }, { do: 'act', acts: ['olhos'] }] },
  { id: 'manda', title: 'Pipo manda', after: 'mexer', icon: 'corre', world: 'park', colour: '#ff7a00',
    intro: L('You tell Pipo what to do!', 'Agora mandas tu no Pipo!'),
    steps: [{ do: 'boss', words: ['salta', 'corre', 'dança', 'dorme', 'come'], rounds: 6 }] },
  { id: 'bolhas', title: 'Mais bolhas!', after: 'lanche', icon: 'mais', world: 'garden', colour: '#c9772f',
    intro: L('Pipo is blowing bubbles!', 'O Pipo vai fazer bolhas!'),
    steps: [{ do: 'more', bubbles: true, rounds: 4 }] },
  { id: 'abraços', title: 'Um abraço', after: 'sentir', icon: 'obrigado', world: 'forest', colour: '#ff5fa2',
    intro: L("Let's cheer up our friends!", 'Vamos animar os amigos!'),
    steps: [{ do: 'cheer', who: [['urso', 'triste'], ['coelho', 'zangado'], ['patinho', 'cansado']] }] },
  { id: 'praia', title: 'Na praia', after: 'lisboa', icon: 'castelo de areia', world: 'praia', colour: '#ffcf33',
    intro: L("We're at the beach!", 'Estamos na praia!'),
    steps: [{ do: 'count', word: 'gaivota', n: 3, y: 40 }, { do: 'find', words: ['elétrico', 'pastel de nata', 'gaivota', 'balde', 'castelo de areia'], rounds: 3 }] },
];

// The words an adventure teaches, in order.
const taught = a => [...new Set(a.stops.flatMap(s => s.steps.filter(st => st.do === 'meet' || st.do === 'command').flatMap(st => st.words)))];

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
    else if (it.idea) { add(it.ask); if (it.move) add(LINES.bossSay(it)); }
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
        if (step.do === 'polite') step.rounds.forEach(([who, it]) => add(LINES.please(word(who), word(it))));
        if (step.do === 'more' && step.friend) add(LINES.wantsMore(word(step.friend)));
        if (step.do === 'cheer') step.who.forEach(([who, f]) => { add(LINES.feels(word(who), word(f))); add(LINES.feels(word(who), word('contente'))); });
      }
    }
  }
  for (const g of GAMES) {
    add(g.title); add(g.intro);
    for (const step of g.steps) if (step.do === 'cheer') step.who.forEach(([who, f]) => { add(LINES.feels(word(who), word(f))); add(LINES.feels(word(who), word('contente'))); });
  }
  if (typeof SONGS !== 'undefined') SONGS.forEach(s => add(s.title));
  return out;
}
