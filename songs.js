// Palavrinhas songs: one sing-along for each adventure's words, in the spirit of Khan Academy Kids'
// circle time. The lyrics are original (no licences needed). tools/make_songs.py has Pipo's Portugal
// voice chant them in time to music it makes, like a lengalenga, and writes down when every word falls;
// songs.js holds what is sung and what happens on screen, audio/songs/ the recordings and
// audio/songs/timing.js when each word is sung.
//
// A song is sections of lines. While a section is sung, `show` stands in the middle of the scene (or
// `shows`, one at a time as each is sung), and every word in `beat` makes it bounce; tapping anything
// makes it dance. `play` is what a tap on the stage adds: a sound the child can play along with. `band` is
// who dances along at the sides (a bunny and a bear unless it says otherwise).

const SONG_STYLE = 'A cheerful, bouncy children\'s nursery song for toddlers, like a preschool TV show. A warm, clear, friendly '
  + 'female vocal sings slowly with very clear diction in European Portuguese (Portugal). Simple catchy melody, ukulele, '
  + 'glockenspiel, soft hand claps and light percussion. Happy, playful sing-along.';
const LULLABY_STYLE = 'A gentle, soothing lullaby for toddlers. A soft, warm female vocal sings slowly and clearly in European '
  + 'Portuguese (Portugal). Music box, soft piano and warm strings. Calm, sleepy and tender.';

const SONGS = [
  {
    id: 'quinta', title: 'Na quinta do Pipo', after: 'patinho', icon: 'vaca', world: 'meadow', colour: '#ffb800', bpm: 104, play: 'boing', band: ['galinha', 'cão'],
    sections: [
      { tag: 'Verse 1', show: 'vaca', beat: ['mu'], lines: ['Na quinta do Pipo há uma vaca,', 'a vaca faz mu, mu, mu!', 'Mu, mu, mu, mu, mu, mu,', 'a vaca faz mu, mu, mu!'] },
      { tag: 'Verse 2', show: 'porco', beat: ['oinc'], lines: ['Na quinta do Pipo há um porco,', 'o porco faz oinc, oinc, oinc!', 'Oinc, oinc, oinc, oinc, oinc, oinc,', 'o porco faz oinc, oinc, oinc!'] },
      { tag: 'Verse 3', show: 'ovelha', beat: ['mé'], lines: ['Na quinta do Pipo há uma ovelha,', 'a ovelha faz mé, mé, mé!', 'Mé, mé, mé, mé, mé, mé,', 'a ovelha faz mé, mé, mé!'] },
      { tag: 'Verse 4', show: 'pato', beat: ['quá'], lines: ['Na quinta do Pipo há um pato,', 'o pato faz quá, quá, quá!', 'Quá, quá, quá, quá, quá, quá,', 'o pato faz quá, quá, quá!'] },
      { tag: 'Outro', shows: ['vaca', 'porco', 'ovelha', 'pato'], lines: ['Na quinta do Pipo, que barulho!', 'Mu, oinc, mé e quá!'] },
    ],
  },
  {
    id: 'comida', title: 'Eu gosto de…', after: 'piquenique', icon: 'maçã', world: 'orchard', colour: '#ff5a5f', bpm: 100, play: 'chomp',
    sections: [
      { tag: 'Verse 1', show: 'maçã', beat: ['nham'], lines: ['Eu gosto de maçã, nham, nham, nham!', 'Eu gosto de maçã, nham, nham, nham!', 'A maçã é tão boa,', 'nham, nham, nham!'] },
      { tag: 'Verse 2', show: 'banana', beat: ['nham'], lines: ['Eu gosto de banana, nham, nham, nham!', 'Eu gosto de banana, nham, nham, nham!', 'A banana é tão boa,', 'nham, nham, nham!'] },
      { tag: 'Verse 3', show: 'pão', beat: ['nham'], lines: ['Eu gosto de pão, nham, nham, nham!', 'Eu gosto de pão, nham, nham, nham!', 'O pão é tão bom,', 'nham, nham, nham!'] },
      { tag: 'Verse 4', show: 'bolo', beat: ['nham'], lines: ['Eu gosto de bolo, nham, nham, nham!', 'Eu gosto de bolo, nham, nham, nham!', 'O bolo é tão bom,', 'nham, nham, nham!'] },
      { tag: 'Outro', shows: ['maçã', 'banana', 'pão', 'bolo'], lines: ['Maçã, banana, pão e bolo,', 'nham, nham, que bom!'] },
    ],
  },
  {
    id: 'cores', title: 'A canção das cores', after: 'cores', icon: 'arco-íris', world: 'flowers', colour: '#0a84ff', bpm: 100, play: 'chime',
    sections: [
      { tag: 'Verse 1', show: 'maçã', colour: 'vermelho', lines: ['Vermelho, vermelho, como a maçã!', 'Vermelho, vermelho, olha a maçã!'] },
      { tag: 'Verse 2', show: 'sol', colour: 'amarelo', lines: ['Amarelo, amarelo, como o sol!', 'Amarelo, amarelo, olha o sol!'] },
      { tag: 'Verse 3', show: 'peixe', colour: 'azul', lines: ['Azul, azul, como o mar!', 'Azul, azul, olha o mar!'] },
      { tag: 'Verse 4', show: 'árvore', colour: 'verde', lines: ['Verde, verde, como a árvore!', 'Verde, verde, olha a árvore!'] },
      { tag: 'Chorus', show: 'arco-íris', lines: ['Vermelho, amarelo, azul e verde,', 'as cores do arco-íris!', 'Vermelho, amarelo, azul e verde,', 'que bonito arco-íris!'] },
    ],
  },
  {
    id: 'corpo', title: 'Olhos, nariz e boca', after: 'neve', icon: 'nariz', world: 'snow', colour: '#4aa8ff', bpm: 108, play: 'tap',
    sections: [
      { tag: 'Verse 1', parts: true, lines: ['Olhos, nariz e boca, mãos e pés, mãos e pés!', 'Olhos, nariz e boca, mãos e pés, mãos e pés!', 'Bate as mãos, bate os pés,', 'olhos, nariz e boca, mãos e pés!'] },
      { tag: 'Verse 2', parts: true, lines: ['Olhos, nariz e boca, mãos e pés, mãos e pés!', 'Olhos, nariz e boca, mãos e pés, mãos e pés!', 'Bate as mãos, bate os pés,', 'olhos, nariz e boca, mãos e pés!'] },
    ],
  },
  {
    id: 'balões', title: 'Cinco balões', after: 'festa', icon: 'balão', world: 'party', colour: '#ff5fa2', bpm: 104, play: 'pop',
    sections: [
      { tag: 'Verse 1', count: 'balão', lines: ['Um balão, dois balões, três balões a voar!', 'Quatro balões, cinco balões, vamos todos contar!'] },
      { tag: 'Chorus', count: 'balão', lines: ['Um, dois, três, quatro, cinco!', 'Um, dois, três, quatro, cinco!', 'Um, dois, três, quatro, cinco balões no ar!'] },
      { tag: 'Verse 2', count: 'balão', lines: ['Um balão, dois balões, três balões a voar!', 'Quatro balões, cinco balões, vamos todos contar!'] },
    ],
  },
  {
    id: 'transportes', title: 'Vrum, vrum, lá vamos nós', after: 'avo', icon: 'autocarro', world: 'town', colour: '#22b5a0', bpm: 104, play: 'honk',
    sections: [
      { tag: 'Verse 1', show: 'carro', drive: true, beat: ['vrum'], lines: ['O carro faz vrum, vrum, vrum,', 'vrum, vrum, vrum, vrum, vrum, vrum!', 'O carro faz vrum, vrum, vrum,', 'pela estrada fora!'] },
      { tag: 'Verse 2', show: 'autocarro', drive: true, beat: ['pi'], lines: ['O autocarro faz pi, pi, pi,', 'pi, pi, pi, pi, pi, pi!', 'O autocarro faz pi, pi, pi,', 'pela cidade fora!'] },
      { tag: 'Verse 3', show: 'comboio', drive: true, beat: ['pouca-terra'], lines: ['O comboio faz pouca-terra,', 'pouca-terra, pouca-terra!', 'O comboio faz pouca-terra,', 'pela linha fora!'] },
      { tag: 'Verse 4', show: 'avião', drive: true, beat: ['zum'], lines: ['O avião faz zum, zum, zum,', 'zum, zum, zum, zum, zum, zum!', 'O avião faz zum, zum, zum,', 'pelo céu fora!'] },
    ],
  },
  {
    id: 'família', title: 'Onde está a mãe?', after: 'escondidas', icon: 'mãe', world: 'house', colour: '#ff2d6f', bpm: 96, play: 'squeak', band: ['cão', 'gato'],
    sections: [
      { tag: 'Verse 1', peek: 'mãe', lines: ['Onde está a mãe? Onde está a mãe?', 'Está aqui! Está aqui!', 'Olá, olá, mãe! Olá, olá, mãe!', 'Um beijinho! Um beijinho!'] },
      { tag: 'Verse 2', peek: 'pai', lines: ['Onde está o pai? Onde está o pai?', 'Está aqui! Está aqui!', 'Olá, olá, pai! Olá, olá, pai!', 'Um beijinho! Um beijinho!'] },
      { tag: 'Verse 3', peek: 'avó', lines: ['Onde está a avó? Onde está a avó?', 'Está aqui! Está aqui!', 'Olá, olá, avó! Olá, olá, avó!', 'Um beijinho! Um beijinho!'] },
      { tag: 'Verse 4', peek: 'bebé', lines: ['Onde está o bebé? Onde está o bebé?', 'Está aqui! Está aqui!', 'Olá, olá, bebé! Olá, olá, bebé!', 'Um beijinho! Um beijinho!'] },
    ],
  },
  {
    id: 'noite', title: 'Boa noite, estrelinhas', after: 'noite', icon: 'estrela', world: 'night', colour: '#5b5bd6', bpm: 72, play: 'chime', lullaby: true, band: ['coruja'],
    sections: [
      { tag: 'Verse 1', stars: true, show: 'lua', lines: ['Brilha a lua lá no céu,', 'brilham as estrelas também.', 'Boa noite, estrelinhas,', 'boa noite, dorme bem.'] },
      { tag: 'Verse 2', shows: ['escova de dentes', 'livro', 'cama'], lines: ['Já lavei os meus dentes,', 'e o livro já acabou.', 'Na caminha, quentinho,', 'o Pipo já se deitou.'] },
      { tag: 'Verse 3', stars: true, show: 'lua', lines: ['Brilha a lua lá no céu,', 'brilham as estrelas também.', 'Boa noite, estrelinhas,', 'boa noite, dorme bem.'] },
    ],
  },
  {
    id: 'dança', title: 'A dança do Pipo', after: 'mexer', icon: 'dança', world: 'party', colour: '#ff7a00', bpm: 116, play: 'tap',
    sections: [
      { tag: 'Verse 1', show: 'salta', move: 'jump', lines: ['Salta, salta, salta, salta com o Pipo!', 'Salta, salta, salta, salta, um, dois, três!'] },
      { tag: 'Verse 2', show: 'dança', move: 'dance', lines: ['Dança, dança, dança, dança com o Pipo!', 'Dança, dança, dança, dança, um, dois, três!'] },
      { tag: 'Verse 3', show: 'corre', move: 'run', lines: ['Corre, corre, corre, corre com o Pipo!', 'Corre, corre, corre, corre, um, dois, três!'] },
      { tag: 'Verse 4', show: 'dorme', move: 'sleep', lines: ['Dorme, dorme, dorme, dorme, shh, shh, shh…', 'Acorda! Vamos outra vez!'] },
    ],
  },
  {
    id: 'lanche', title: 'Mais, por favor!', after: 'lanche', icon: 'bolachas', world: 'kitchen', colour: '#c9772f', bpm: 100, play: 'chomp', band: ['coelho', 'patinho'],
    sections: [
      { tag: 'Verse 1', show: 'urso', feed: true, lines: ['O urso tem fome, quer uma bolacha!', 'Uma bolacha, por favor!', 'Nham, nham, nham, acabou!', 'Mais, mais, mais, por favor!'] },
      { tag: 'Verse 2', show: 'urso', feed: true, lines: ['Aqui está, urso, mais uma bolacha!', 'Obrigado, obrigado!', 'Nham, nham, nham, acabou!', 'Mais, mais, mais, por favor!'] },
      { tag: 'Outro', show: 'urso', lines: ['Obrigado, urso! Obrigado, Pipo!', 'Que lanche tão bom!'] },
    ],
  },
  {
    id: 'contente', title: 'Se estás contente', after: 'sentir', icon: 'contente', world: 'garden', colour: '#ff5fa2', bpm: 104, play: 'clap',
    sections: [
      { tag: 'Verse 1', show: 'mãos', act: 'palmas', lines: ['Se estás contente, bate palmas!', 'Se estás contente, bate palmas!', 'Se estás contente, mostra a toda a gente,', 'se estás contente, bate palmas!'] },
      { tag: 'Verse 2', show: 'pés', act: 'pes', lines: ['Se estás contente, bate os pés!', 'Se estás contente, bate os pés!', 'Se estás contente, mostra a toda a gente,', 'se estás contente, bate os pés!'] },
      { tag: 'Verse 3', show: 'salta', act: 'salta', lines: ['Se estás contente, dá um salto!', 'Se estás contente, dá um salto!', 'Se estás contente, mostra a toda a gente,', 'se estás contente, dá um salto!'] },
      { tag: 'Verse 4', show: 'contente', lines: ['Se estás contente, diz olá!', 'Se estás contente, diz olá!', 'Se estás contente, mostra a toda a gente,', 'se estás contente, diz olá!'] },
    ],
  },
  {
    id: 'lisboa', title: 'O elétrico amarelo', after: 'lisboa', icon: 'elétrico', world: 'lisboa', colour: '#ffcf33', bpm: 100, play: 'chime', band: ['gaivota', 'avô'],
    sections: [
      { tag: 'Verse 1', show: 'elétrico', drive: true, beat: ['tlim'], lines: ['O elétrico amarelo sobe a rua devagar,', 'tlim, tlim, tlim, tlim, vamos passear!'] },
      { tag: 'Verse 2', show: 'gaivota', lines: ['A gaivota lá no alto, a voar, a voar,', 'lá em cima, lá em baixo, sobre o rio e o mar!'] },
      { tag: 'Verse 3', show: 'pastel de nata', lines: ['Um pastel de nata quentinho, para mim e para o avô,', 'nham, nham, nham, que delícia, já acabou!'] },
      { tag: 'Chorus', show: 'lisboa', lines: ['Lisboa, Lisboa, que bonita és!', 'Lisboa, Lisboa, que bonita és!'] },
    ],
  },
];

// The lyrics as the song-maker reads them.
const songLyrics = s => s.sections.map(sec => `[${sec.tag}]\n${sec.lines.join('\n')}`).join('\n\n');
