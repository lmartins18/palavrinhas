// Palavrinhas illustrations: season two (actions, little phrases, feelings, Lisbon and the beach).
// The child in the action and feeling pictures is the same kid as pplKid in people.js (brown hair,
// teal top), here with a whole body when it is doing something. Helpers carry an s2 prefix, since
// every art file shares one global scope.

// ---------- The kid ----------
const S2_BROW = '#8a5530';
const s2Line = (d, w = 2.2, c = INK) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const s2Sparkle = (x, y, s = 4, fill = '#ffd23f') =>
  `<path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z" fill="${fill}"/>`;
// A 'z' of sleep, drawn as a line (never text).
const s2Z = (x, y, s, c = '#8b86e8') => s2Line(`M${x} ${y} h${s} l${-s} ${s} h${s}`, Math.max(2.4, s * .3), c);
// A falling tear.
const s2Tear = (x, y, s = 3.6) => `<path d="M${x} ${y - s * 1.7} C${x + s * .5} ${y - s} ${x + s} ${y - s * .5} ${x + s} ${y} A${s} ${s} 0 0 1 ${x - s} ${y} C${x - s} ${y - s * .5} ${x - s * .5} ${y - s} ${x} ${y - s * 1.7}Z" fill="#59b8ff"/>
  <ellipse cx="${x - s * .35}" cy="${y - s * .1}" rx="${s * .28}" ry="${s * .45}" fill="#fff" opacity=".7"/>`;

// The kid's face in pplKid's coordinates (head centre 50, 43). `dx` turns it a little to the left.
const s2Face = ({ eyes: e = 'open', mouth: m = 'smile', brows, cheeks = 'pink', er = 3.8, sw = 2.2, dx = 0 } = {}) => {
  const L = 40 + dx, R = 60 + dx, M = 50 + dx, ey = 45;
  const both = f => f(L) + f(R);
  let s = '';
  if (brows === 'sad') s += s2Line(`M${L - 7} 39 Q${L - 1} 38.4 ${L + 5} 34.6`, 2.6, S2_BROW) + s2Line(`M${R - 5} 34.6 Q${R + 1} 38.4 ${R + 7} 39`, 2.6, S2_BROW);
  if (brows === 'angry') s += s2Line(`M${L - 7} 34.4 Q${L - 1} 35.4 ${L + 6} 39.4`, 2.8, S2_BROW) + s2Line(`M${R - 6} 39.4 Q${R + 1} 35.4 ${R + 7} 34.4`, 2.8, S2_BROW);
  if (e === 'open') s += eyes(L, R, ey, er);
  if (e === 'happy') s += both(x => s2Line(`M${x - 5} ${ey + 1.5} Q${x} ${ey - 4.5} ${x + 5} ${ey + 1.5}`, sw + .4));
  if (e === 'closed') s += both(x => s2Line(`M${x - 5} ${ey} Q${x} ${ey + 4.5} ${x + 5} ${ey}`, sw + .2));
  if (e === 'half') s += eyes(L, R, ey + 1.4, er) + [[L, -1], [R, 1]].map(([x, o]) => {
    const lid = `M${x - 5.6} ${ey + 1 + o * -.8} Q${x} ${ey - .6} ${x + 5.6} ${ey + 1 + o * .8}`;
    return `<path d="${lid} V${ey - 6} H${x - 5.6}Z" fill="#f0bf98"/>` + s2Line(lid, sw) +
      s2Line(`M${x - 3.6} ${ey + 7} Q${x} ${ey + 8.6} ${x + 3.6} ${ey + 7}`, 1.6, '#e5a57e');
  }).join('');
  s += cheeks === 'red'
    ? `<ellipse cx="${L - 7}" cy="55" rx="6.4" ry="4.4" fill="#ff4f5e" opacity=".55"/><ellipse cx="${R + 7}" cy="55" rx="6.4" ry="4.4" fill="#ff4f5e" opacity=".55"/>`
    : cheek(L - 7, 55, 3.8) + cheek(R + 7, 55, 3.8);
  const mouths = {
    smile: () => smile(M, 57.5, 5.5, sw),
    small: () => smile(M, 58, 3.6, sw),
    grin: () => `<path d="M${M - 9.5} 54.5 H${M + 9.5} Q${M + 9.5} 66.5 ${M} 66.5 Q${M - 9.5} 66.5 ${M - 9.5} 54.5Z" fill="#b83a50"/>
      <path d="M${M - 8} 54.5 H${M + 8} Q${M + 8} 57.6 ${M + 5.6} 57.6 H${M - 5.6} Q${M - 8} 57.6 ${M - 8} 54.5Z" fill="#fff"/>
      <ellipse cx="${M}" cy="63" rx="5.4" ry="2.8" fill="#ff8fa3"/>`,
    open: () => `<path d="M${M - 6} 55 H${M + 6} Q${M + 6} 63.5 ${M} 63.5 Q${M - 6} 63.5 ${M - 6} 55Z" fill="#b83a50"/><ellipse cx="${M}" cy="60.8" rx="3.6" ry="2.1" fill="#ff8fa3"/>`,
    frown: () => s2Line(`M${M - 6.5} 62 Q${M} 55.5 ${M + 6.5} 62`, sw + .3),
    yawn: () => `<ellipse cx="${M}" cy="59.5" rx="5.6" ry="7" fill="#b83a50"/><ellipse cx="${M}" cy="63.6" rx="3.6" ry="2.4" fill="#ff8fa3"/>`,
    o: () => `<ellipse cx="${M}" cy="58.5" rx="3.6" ry="4.2" fill="#b83a50"/><ellipse cx="${M}" cy="60.4" rx="2.2" ry="1.4" fill="#ff8fa3"/>`,
  };
  return s + mouths[m]();
};

// The kid's head in pplKid's coordinates; the fringe sits a touch higher to leave room for eyebrows.
const s2Head = (face = {}, side = false) => `
  <ellipse cx="50" cy="43" rx="25" ry="26" fill="#f0bf98"/>
  ${side ? '' : '<ellipse cx="25.5" cy="46" rx="4.4" ry="5.8" fill="#e5a57e"/>'}<ellipse cx="74.5" cy="46" rx="4.4" ry="5.8" fill="#e5a57e"/>
  <path d="M25.5 44 Q22 12 50 12 Q78 12 74.5 44 Q72 31 68 26 Q64 31 57 28 Q51 33 44 28 Q37 32 32 26 Q28 31 25.5 44Z" fill="#b5784a"/>
  <path d="M68 26 Q72 31 74.5 44 Q76 26 66 17 Q71 22 68 26Z" fill="#9a6237"/>
  <path d="M45 14 Q45 4 56 5 Q50 8 52 14Z" fill="#b5784a"/>
  <path d="M36 18 Q43 14 50 15" stroke="#d39a68" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  ${s2Face({ dx: side ? -6 : 0, ...face })}`;
// The head placed with its centre at (x, y), scaled by s and tilted by rot.
const s2HeadAt = (x, y, s, face, rot = 0, side = false) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-50 -43)">${s2Head(face, side)}</g>`;
// Head and shoulders, exactly like pplKid.
const s2Bust = (face, extra = '') => `
  ${shadow(50, 92, 28)}
  <path d="M24 92 Q24 74 40 69 H60 Q76 74 76 92Z" fill="#3cc6b4"/>
  <path d="M60 69 Q76 74 76 92 H63 Q65 79 58 72Z" fill="#27a898"/>
  <path d="M43 64 H57 V71 Q50 75 43 71Z" fill="#e5a57e"/>
  <path d="M40 69 Q50 78 60 69 L62.5 71 Q50 82 37.5 71Z" fill="#27a898"/>
  ${s2Head(face)}${extra}`;

// Body parts for the whole kid: limbs are chunky rounded bars, the top is teal, the shorts blue.
const s2Limb = (d, c = '#3cc6b4', w = 7.5) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const s2Arm = d => s2Limb(d, '#3cc6b4', 7.5);
const s2ArmBack = d => s2Limb(d, '#27a898', 7.5);
const s2Leg = d => s2Limb(d, '#f0bf98', 6.6);
const s2LegBack = d => s2Limb(d, '#e5a57e', 6.6);
const s2Hand = (x, y, r = 4.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f0bf98"/><circle cx="${x - r * .32}" cy="${y - r * .32}" r="${r * .34}" fill="#fff" opacity=".4"/>`;
// The top and shorts, hung from the neck at (x, y); rot leans it, sx narrows it for a side view.
const s2Torso = (x, y, rot = 0, sx = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sx} 1)">
  <path d="M-11.5 17 H11.5 L12.5 26.5 Q12.5 28.5 10.5 28.5 H2.5 Q1 28.5 0 25 Q-1 28.5 -2.5 28.5 H-10.5 Q-12.5 28.5 -12.5 26.5Z" fill="#5a78d8"/>
  <path d="M5 17 H11.5 L12.5 26.5 Q12.5 28.5 10.5 28.5 H6 Q8 23 5 17Z" fill="#4561c0"/>
  <path d="M-11.5 4 Q-11.5 -1 -6 -1 H6 Q11.5 -1 11.5 4 L12.5 18 Q12.5 21 9.5 21 H-9.5 Q-12.5 21 -12.5 18Z" fill="#3cc6b4"/>
  <path d="M6 -1 Q11.5 -1 11.5 4 L12.5 18 Q12.5 21 9.5 21 H5.5 Q9 12 6 -1Z" fill="#27a898"/>
  <path d="M-5.5 -.6 Q0 4.5 5.5 -.6" stroke="#27a898" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  ${shine(-6.5, 6, 3.4, 1.8, -50, .3)}</g>`;
// Shoes with a white sock, the ankle at (x, y): seen from the front, or from the side with the toe on the left.
const s2ShoeF = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">
  <rect x="-3.6" y="-6.5" width="7.2" height="4.5" rx="2" fill="#fff"/>
  <path d="M-6.5 1.5 Q-6.5 -3.5 0 -3.5 Q6.5 -3.5 6.5 1.5 V2.5 Q6.5 5 4 5 H-4 Q-6.5 5 -6.5 2.5Z" fill="#ff5a5f"/>
  <path d="M-6.5 2.4 H6.5 V2.5 Q6.5 5 4 5 H-4 Q-6.5 5 -6.5 2.5Z" fill="#e23649"/>
  <ellipse cx="-2.6" cy="-1" rx="2" ry="1.1" fill="#fff" opacity=".45"/></g>`;
const s2ShoeS = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">
  <rect x="-3.4" y="-6.5" width="7" height="4.5" rx="2" fill="#fff"/>
  <path d="M4.5 -2 Q4.5 -4.5 1.5 -4.5 H-2 Q-9.5 -4 -9.5 1.5 V2.5 Q-9.5 4.5 -7.5 4.5 H3 Q4.5 4.5 4.5 2.5Z" fill="#ff5a5f"/>
  <path d="M-9.5 2 H4.5 V2.5 Q4.5 4.5 2.5 4.5 H-7.5 Q-9.5 4.5 -9.5 2.5Z" fill="#e23649"/>
  <ellipse cx="-5" cy="-1.2" rx="2.2" ry="1.1" fill="#fff" opacity=".45"/></g>`;
// A music note.
const s2Note = (x, y, s, c, dark) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M3.4 0 V-19 Q9 -17 11 -10" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <ellipse cx="0" cy="0" rx="5" ry="3.8" transform="rotate(-20)" fill="${c}"/>
  <path d="M4.6 -1.6 A5 3.8 -20 0 1 -3.6 2.8 Q2 2 4.6 -1.6Z" fill="${dark}"/></g>`;

// ---------- Actions ----------
ART['salta'] = () => `
  ${shadow(50, 91, 16)}
  ${s2Line('M43 85 L40.5 88 M50 85.6 V89 M57 85 L59.5 88', 2.2, '#ffc233')}
  ${s2Line('M14 30 Q11 24 14 18 M20 26 Q19 22 21 19 M86 30 Q89 24 86 18 M80 26 Q81 22 79 19', 2.4, '#ffc233')}
  ${s2Arm('M40 45 Q31 38 28 24')}${s2Arm('M60 45 Q69 38 72 24')}
  ${s2Hand(27.5, 21)}${s2Hand(72.5, 21)}
  ${s2Leg('M45 67 Q36 72 40 79')}${s2Leg('M55 67 Q64 72 60 79')}
  ${s2ShoeF(40, 80, 8)}${s2ShoeF(60, 80, -8)}
  ${s2Torso(50, 42)}
  ${s2HeadAt(50, 27, .56, { mouth: 'grin' })}`;

ART['dança'] = () => `
  ${shadow(49, 91, 22)}
  ${s2Note(18, 34, 1, '#a368f5', '#8a4fe0')}${s2Note(84, 52, .8, '#ff7fa8', '#ec5f93')}${s2Note(83, 22, .6, '#4aa8ff', '#3d8fe0')}
  ${s2Arm('M40 45 Q28 50 33 60')}${s2Hand(34, 60.5)}
  ${s2Arm('M60 45 Q70 37 69 22')}${s2Hand(69, 19)}
  ${s2Leg('M44 67 Q43 77 43 84')}${s2ShoeF(43, 85)}
  ${s2Leg('M53 68 Q63 71 61 80')}${s2ShoeF(61.5, 81, -28)}
  ${s2Torso(50, 42, 8)}
  ${s2HeadAt(47, 27, .56, { eyes: 'happy', mouth: 'open' }, -10)}`;

ART['corre'] = () => `
  ${shadow(50, 91, 24)}
  ${s2Line('M80 32 H94 M76 46 H92 M82 60 H95', 3, '#9fd0f2')}
  <g fill="#e7e3f0"><circle cx="66" cy="87" r="4.2"/><circle cx="73" cy="85" r="3.2"/><circle cx="79" cy="86.6" r="2.2"/></g>
  ${s2ArmBack('M49 47 Q59 52 64 45')}${s2Hand(65, 43.5, 4.2)}
  ${s2LegBack('M54 67 Q62 77 71 71')}${s2ShoeS(71.5, 70.5, -118)}
  ${s2Torso(46, 43, -14, .86)}
  ${s2Leg('M48 67 Q39 70 37 80')}${s2ShoeS(37.5, 81, -4)}
  ${s2Arm('M45 48 Q35 57 30 50')}${s2Hand(29.5, 49)}
  ${s2HeadAt(43, 28, .56, { mouth: 'grin' }, -8, true)}`;

ART['dorme'] = () => `
  ${shadow(50, 91, 44)}
  <rect x="6" y="76" width="88" height="12" rx="6" fill="#d6e3f3"/><rect x="6" y="76" width="88" height="8" rx="4" fill="#f6f9ff"/>
  <path d="M8 62 Q8 50 22 50 H40 Q50 50 50 60 Q50 72 40 72 H20 Q8 72 8 62Z" fill="#fff"/>
  <path d="M8 64 Q10 72 20 72 H40 Q48 72 50 64 Q46 68 38 68 H20 Q12 68 8 64Z" fill="#dfe8f5"/>
  ${s2HeadAt(31, 50, .56, { eyes: 'closed', mouth: 'small' }, -12)}
  <path d="M36 80 V70 Q36 61 46 59 Q56 56 66 58 Q78 54 87 58 Q94 62 94 72 V78 Q94 82 90 82 H40 Q36 82 36 80Z" fill="#4aa8ff"/>
  <path d="M36 74 Q62 80 94 72 V78 Q94 82 90 82 H40 Q36 82 36 78Z" fill="#3d8fe0"/>
  <g fill="#ffd84d"><circle cx="54" cy="69" r="2.2"/><circle cx="69" cy="67" r="2.2"/><circle cx="83" cy="65" r="2.2"/><circle cx="62" cy="76" r="2"/><circle cx="77" cy="76" r="2"/><circle cx="46" cy="76" r="2"/></g>
  <path d="M36.4 66 Q38 60 46 58.6 Q56 56 66 58 L65.4 62.6 Q56 60.6 47 62.4 Q40 63.8 36.2 70Z" fill="#fff"/>
  <path d="M36.2 70 Q40 63.8 47 62.4 Q56 60.6 65.4 62.6 L65.2 64 Q56 62.2 47.4 64 Q40.6 65.4 36.2 71.6Z" fill="#dfe8f5"/>
  ${shine(80, 61, 5, 1.6, 20, .4)}
  ${s2Z(52, 30, 6)}${s2Z(64, 18, 8)}${s2Z(79, 6, 10)}`;

ART['come'] = () => `
  ${s2Arm('M60 56 Q70 62 66 72')}
  ${s2Torso(50, 53)}
  ${s2HeadAt(50, 35, .64, { eyes: 'happy', mouth: 'o' })}
  <rect x="4" y="76" width="92" height="15" rx="5" fill="#c98a4b"/><rect x="4" y="74" width="92" height="10" rx="5" fill="#e0a35c"/>
  ${shine(16, 77, 7, 1.4, 0, .45)}
  <path d="M46 66 Q48 84 64 84 Q80 84 82 66Z" fill="#ff7f9c"/>
  <path d="M82 66 Q80 84 64 84 Q72 80 74 66Z" fill="#e85f84"/>
  <ellipse cx="64" cy="66" rx="18" ry="5" fill="#ff9eb5"/>
  <ellipse cx="64" cy="66.5" rx="15" ry="3.6" fill="#ffb347"/>
  <ellipse cx="60" cy="65.6" rx="5" ry="1.4" fill="#ffd08a"/>
  ${shine(52, 72, 2, 4, 10, .45)}
  ${s2Hand(66, 72)}
  ${s2Arm('M40.5 57 L31 66.5 L36 61.5')}
  <path d="M36 61 L44.5 49" stroke="#c9c3d9" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="46" cy="47" rx="5" ry="3.4" transform="rotate(-35 46 47)" fill="#c9c3d9"/>
  <ellipse cx="46.4" cy="46" rx="3.6" ry="2.2" transform="rotate(-35 46.4 46)" fill="#ffb347"/>
  ${s2Hand(36, 62)}
  ${s2Sparkle(20, 30, 4.4)}${s2Sparkle(82, 26, 3.6)}`;

// ---------- Little phrases ----------
// A chocolate-chip cookie lying flat, seen a little from above, with its thickness showing.
const s2Cookie = (x, y, rx, ry = rx * .42, t = 4.5) => {
  const chips = [[-.52, -.05], [-.05, -.5], [.48, .1], [.05, .45], [.12, -.02]];
  return `<ellipse cx="${x}" cy="${y + t}" rx="${rx}" ry="${ry}" fill="#b8732f"/>
    <rect x="${x - rx}" y="${y}" width="${2 * rx}" height="${t}" fill="#b8732f"/>
    <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#eaab5c"/>
    <ellipse cx="${x + rx * .08}" cy="${y + ry * .14}" rx="${rx * .82}" ry="${ry * .7}" fill="#e09a48" opacity=".45"/>
    ${chips.map(([u, v]) => `<ellipse cx="${(x + u * rx).toFixed(1)}" cy="${(y + v * ry).toFixed(1)}" rx="${(rx * .13).toFixed(1)}" ry="${(ry * .2).toFixed(1)}" fill="#6b3e26"/>`).join('')}
    ${shine(x - rx * .5, y - ry * .4, rx * .2, ry * .16, -8, .55)}`;
};

ART['mais'] = () => `
  ${shadow(36, 91, 24)}
  ${s2Cookie(36, 76, 20, 8.4, 5)}${s2Cookie(36, 66, 20, 8.4, 5)}
  <g transform="rotate(-14 34 40)">${s2Cookie(34, 40, 18, 7.6, 4.6)}</g>
  ${s2Line('M24 56 Q34 52 44 54', 2.4, '#ffc233')}
  <path d="M71 16 Q71 12 75 12 H79 Q83 12 83 16 V26 H93 Q97 26 97 30 V34 Q97 38 93 38 H83 V48 Q83 52 79 52 H75 Q71 52 71 48 V38 H61 Q57 38 57 34 V30 Q57 26 61 26 H71Z" fill="#3fa94f" transform="translate(1.5 2.5)"/>
  <path d="M71 16 Q71 12 75 12 H79 Q83 12 83 16 V26 H93 Q97 26 97 30 V34 Q97 38 93 38 H83 V48 Q83 52 79 52 H75 Q71 52 71 48 V38 H61 Q57 38 57 34 V30 Q57 26 61 26 H71Z" fill="#5cc96b"/>
  ${shine(76, 18, 1.8, 4, 0, .6)}${shine(63, 31, 3.4, 1.6, 0, .6)}`;

// One of two hands pressed palm to palm, fingers up, its inner edge on x=0 and wrist at the bottom.
const s2PrayHand = (c, mid, dark) => `
  <rect x="-15" y="19" width="16" height="12" rx="4.5" fill="#3cc6b4"/><rect x="-15" y="26" width="16" height="5" rx="2.5" fill="#27a898"/>
  <rect x="-17.6" y="-14" width="6" height="25" rx="3" transform="rotate(-14 -14.6 11)" fill="${dark}"/>
  <rect x="-15" y="-22" width="6.2" height="32" rx="3.1" transform="rotate(-9 -12 10)" fill="${mid}"/>
  <rect x="-11.4" y="-28" width="6.4" height="38" rx="3.2" transform="rotate(-4 -8.2 10)" fill="${dark}"/>
  <rect x="-6.6" y="-30" width="6.6" height="40" rx="3.3" fill="${c}"/>
  <path d="M0 -4 V22 H-12.5 Q-16.5 14 -15.6 6 Q-14.6 -2 -8 -4Z" fill="${c}"/>
  <rect x="-7.6" y="-8" width="6.6" height="21" rx="3.3" transform="rotate(4 -4.3 13)" fill="${dark}"/>
  <rect x="-6.4" y="-8.6" width="6.2" height="21" rx="3.1" transform="rotate(4 -3.3 13)" fill="${c}"/>
  <ellipse cx="-3.1" cy="-5.2" rx="1.9" ry="2.4" transform="rotate(4 -3.1 -5.2)" fill="#fff" opacity=".35"/>`;

ART['por favor'] = () => `
  <g transform="translate(50 53) scale(1.12)">
    <g>${s2PrayHand('#f0bf98', '#eab38b', '#e2a47e')}</g>
    <g transform="scale(-1 1)">${s2PrayHand('#ebb48b', '#e2a47e', '#d99670')}</g>
    ${shine(-3.6, -20, 1.4, 5, 0, .55)}
  </g>
  ${s2Line('M22 50 Q18 44 21 37 M78 50 Q82 44 79 37', 2.4, '#ffc233')}
  ${s2Sparkle(24, 24, 6.4)}${s2Sparkle(78, 18, 5)}${s2Sparkle(84, 64, 3.6)}${s2Sparkle(15, 66, 3.6)}`;

ART['obrigado'] = () => `
  ${shadow(50, 92, 22)}
  <path d="M50 86 Q12 62 12 36 Q12 14 32 14 Q44 14 50 27 Q56 14 68 14 Q88 14 88 36 Q88 62 50 86Z" fill="#ff4f5e"/>
  <path d="M88 36 Q88 62 50 86 Q62 74 72 62 Q84 46 80 22 Q88 28 88 36Z" fill="#e23649"/>
  ${shine(27, 29, 7, 4.4, -40, .55)}<circle cx="21" cy="40" r="2.2" fill="#fff" opacity=".5"/>
  ${eyes(39, 61, 45, 4)}
  ${cheek(31, 54, 4)}${cheek(69, 54, 4)}
  ${smile(50, 54, 6.5, 2.6)}
  ${s2Sparkle(90, 12, 5)}${s2Sparkle(9, 70, 3.6)}`;

// One open hand, palm towards us, in the kid's teal sleeve; drawn round (0, 0).
const s2Palm = () => `
  <rect x="-12" y="17" width="24" height="12" rx="5" fill="#3cc6b4"/>
  <rect x="-12" y="24" width="24" height="5" rx="2.5" fill="#27a898"/>
  <rect x="-3.6" y="-12.5" width="7.4" height="15" rx="3.7" transform="translate(10 8) rotate(36)" fill="#f0bf98"/>
  <rect x="-12.6" y="-15" width="6.2" height="20" rx="3.1" fill="#f0bf98"/>
  <rect x="-6.2" y="-20.5" width="6.2" height="24" rx="3.1" fill="#f0bf98"/>
  <rect x="0.2" y="-22" width="6.2" height="26" rx="3.1" fill="#f0bf98"/>
  <rect x="6.6" y="-18.5" width="6" height="22" rx="3" fill="#f0bf98"/>
  <rect x="-12.6" y="-6" width="25.2" height="25" rx="11" fill="#f0bf98"/>
  <path d="M-12.5 9 Q-11 19 0 19 Q11 19 12.5 9 Q12 16 4 17 Q-8 18 -12.5 9Z" fill="#e5a57e"/>
  <path d="M-5 9 Q0 12 6 8" stroke="#e5a57e" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  ${shine(-5, 0, 4, 2.6, -30, .5)}`;

ART['acabou'] = () => `
  ${shadow(50, 91, 34)}
  <g transform="translate(18 38) rotate(-20) scale(-.92 .92)">${s2Palm()}</g>
  <g transform="translate(82 38) rotate(20) scale(.92)">${s2Palm()}</g>
  ${s2Line('M6 22 Q4 15 8 9 M94 22 Q96 15 92 9', 2.4, '#ffc233')}
  <path d="M22 64 Q24 89 50 89 Q76 89 78 64Z" fill="#4aa8ff"/>
  <path d="M78 64 Q76 89 50 89 Q66 84 70 64Z" fill="#3d8fe0"/>
  <ellipse cx="50" cy="64" rx="28" ry="8" fill="#7cc4ff"/>
  <ellipse cx="50" cy="64.6" rx="24" ry="5.6" fill="#eaf5ff"/>
  <g fill="#e0a35c"><ellipse cx="43" cy="65" rx="1.6" ry="1.1"/><ellipse cx="55" cy="66" rx="1.4" ry="1"/><ellipse cx="50" cy="63.4" rx="1.2" ry=".9"/><circle cx="17" cy="88" r="1.4"/><circle cx="83" cy="87.4" r="1.6"/><circle cx="88" cy="89" r="1.1"/></g>
  ${shine(30, 72, 2.2, 5, 15, .45)}`;

// ---------- Feelings ----------
ART['contente'] = () => s2Bust({ mouth: 'grin', er: 4 },
  s2Sparkle(15, 22, 5.5) + s2Sparkle(86, 18, 4.6) + s2Sparkle(88, 50, 3.4) + s2Sparkle(11, 48, 3));

ART['triste'] = () => s2Bust({ brows: 'sad', mouth: 'frown' }, s2Tear(33.6, 56, 4.2));

ART['zangado'] = () => {
  const puff = (x, y, k) => `<g fill="#e2deef" transform="translate(${x} ${y}) scale(${k})"><circle cx="0" cy="0" r="5"/><circle cx="6" cy="-4" r="4.4"/><circle cx="11" cy="1" r="3.6"/></g>
    <g fill="#fff" transform="translate(${x} ${y}) scale(${k})"><circle cx="-1" cy="-1.4" r="2.6"/><circle cx="5.4" cy="-5" r="2"/></g>`;
  return s2Bust({ brows: 'angry', mouth: 'frown', cheeks: 'red', sw: 2.6 },
    puff(7, 24, 1) + `<g transform="matrix(-1 0 0 1 100 0)">${puff(7, 24, 1)}</g>`);
};

ART['cansado'] = () => s2Bust({ eyes: 'half', mouth: 'yawn' }, s2Z(78, 22, 6) + s2Z(86, 8, 8));

// ---------- Lisbon and the beach ----------
const s2Wheel = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#3b3355"/><circle cx="${x}" cy="${y}" r="${(r * .45).toFixed(1)}" fill="#c9c3d9"/><circle cx="${x}" cy="${y}" r="${(r * .18).toFixed(1)}" fill="#3b3355"/>`;

// Lisbon's yellow tram 28, front on the left, its pole reaching up to the wire.
const s2Tram = (wire = true) => {
  const win = x => `<rect x="${x}" y="35" width="8.6" height="17" rx="2.4" fill="#bfe8ff"/><path d="M${x + 1.2} 45 L${x + 6} 36 H${x + 7.6} L${x + 1.2} 48Z" fill="#fff" opacity=".55"/>`;
  return `
  ${wire ? '<path d="M0 8 H100" stroke="#5a4f7a" stroke-width="1.6"/>' : ''}
  ${shadow(50, 92, 44)}
  <rect x="2" y="86" width="96" height="5" rx="2.5" fill="#8f87ad"/><rect x="2" y="86" width="96" height="2.6" rx="1.3" fill="#b9b1d0"/>
  <path d="M62 22 L80 8.5" stroke="#3b3355" stroke-width="2.2" stroke-linecap="round"/><circle cx="80" cy="8.5" r="2.2" fill="#3b3355"/>
  <rect x="31" y="20" width="48" height="7" rx="3" fill="#d9d3e8"/>
  <path d="M12 31 Q13 25 22 25 H86 Q91 25 91 31Z" fill="#f1eef8"/>
  <rect x="58" y="19" width="9" height="4" rx="2" fill="#4a3f6b"/>
  <rect x="13" y="23.5" width="12" height="6.5" rx="1.6" fill="#3b3355"/>
  ${s2Line('M15.4 25.6 Q15.4 24.9 16.6 24.9 Q17.8 24.9 17.8 25.9 Q17.8 26.7 15.4 28.4 H17.9', .9, '#ffd84d')}
  <circle cx="21" cy="25.7" r=".9" fill="none" stroke="#ffd84d" stroke-width=".9"/><circle cx="21" cy="27.7" r="1.05" fill="none" stroke="#ffd84d" stroke-width=".9"/>
  <path d="M8 40 Q8 30 18 30 H87 Q92 30 92 35 V74 Q92 78 88 78 H13 Q8 78 8 73Z" fill="#ffc93c"/>
  <path d="M8 64 H92 V74 Q92 78 88 78 H13 Q8 78 8 73Z" fill="#f2a81d"/>
  <rect x="8" y="55" width="84" height="5" fill="#fff"/><rect x="8" y="58.4" width="84" height="1.6" fill="#e6e9f4"/>
  ${shine(50, 32.4, 34, 1.4, 0, .55)}
  <path d="M8 41 Q8 35 14 35 H18.6 V52 H8Z" fill="#bfe8ff"/><path d="M9.4 44 L13 36 H15 L9.4 48Z" fill="#fff" opacity=".55"/>
  <rect x="22" y="34" width="10.6" height="41" rx="2" fill="#f2a81d"/>
  <rect x="23.4" y="35.6" width="7.8" height="16.4" rx="1.6" fill="#bfe8ff"/><rect x="23.4" y="61" width="7.8" height="11" rx="1.6" fill="#ffd36b"/>
  ${win(36)}${win(48)}${win(60)}${win(72)}${win(83)}
  <circle cx="11" cy="68" r="3.2" fill="#ffe066"/>
  <rect x="6" y="73" width="6" height="4" rx="2" fill="#4a3f6b"/>
  <rect x="18" y="76" width="64" height="6" rx="2.5" fill="#4a3f6b"/>
  ${s2Wheel(31, 80, 6.6)}${s2Wheel(69, 80, 6.6)}`;
};
ART['elétrico'] = () => s2Tram(true);

ART['gaivota'] = () => `
  ${shadow(56, 91, 26)}
  ${s2Line('M51 72 V86 M61 72 V86', 2.8, '#f58a2a')}
  <path d="M51 85 L43 88.6 Q41.6 90.6 43.6 90.6 H53 Q54.6 90.6 54 88.6Z" fill="#ff9a3c"/>
  <path d="M61 85 L53 88.6 Q51.6 90.6 53.6 90.6 H63 Q64.6 90.6 64 88.6Z" fill="#f58a2a"/>
  <path d="M78 54 L96 57 Q98 60 95 63 L78 66Z" fill="#fff"/><path d="M88 55.6 L96 57 Q98 60 95 63 L88 64.4Z" fill="#3b3355"/>
  <ellipse cx="58" cy="60" rx="26" ry="16.5" fill="#fff"/>
  <path d="M83.6 64 A26 16.5 0 0 1 33.4 65.4 Q60 80 83.6 64Z" fill="#e6e9f4"/>
  <path d="M42 54 Q54 44 72 48 Q86 51 97 58 Q88 66 72 66 Q52 66 42 54Z" fill="#b8c3d9"/>
  <path d="M84 53.6 Q92 55.6 97 58 Q90 64 80 65.6 Q86 60 84 53.6Z" fill="#3b3355"/>
  <circle cx="88" cy="60.4" r="1.3" fill="#fff"/>
  ${s2Line('M54 58 Q64 61 76 58 M60 54 Q68 56 76 54', 1.8, '#9aa6c0')}
  ${shine(60, 49, 7, 1.8, -10, .55)}
  <circle cx="34" cy="38" r="15.5" fill="#fff"/>
  <path d="M49 42 A15.5 15.5 0 0 1 26 51.6 Q42 50 49 42Z" fill="#e6e9f4"/>
  <path d="M20 39 L6 41.6 Q4.2 43.2 6.4 44.2 L20 46.6Z" fill="#ffc93c"/>
  <path d="M5.6 43.2 Q5.6 43.8 6.4 44.2 L20 46.6 V42.8Z" fill="#f2a81d"/>
  <circle cx="10.6" cy="44.4" r="1.4" fill="#ff4f5e"/>
  ${eye(29, 35, 3.6)}
  ${cheek(29, 44, 2.8)}
  ${shine(31, 27, 4, 2.2, -30, .5)}`;

ART['pastel de nata'] = () => {
  // Fluted pastry: bands between the rim (rx 37) and the base (rx 27), alternately lighter and darker.
  const n = 12, f = v => v.toFixed(1);
  const top = t => [50 + 37 * Math.cos(t), 54 + 14 * Math.sin(t)], bot = t => [50 + 27 * Math.cos(t), 80 + 8 * Math.sin(t)];
  const flutes = Array.from({ length: n }, (_, i) => {
    const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n, [a, b] = top(t0), [c, d] = top(t1), [e, g] = bot(t1), [h, k] = bot(t0);
    const fill = i % 2 ? (i < n / 2 ? '#d68a33' : '#e39a3e') : (i < n / 2 ? '#c27a2a' : '#f0ae52');
    return `<path d="M${f(a)} ${f(b)} L${f(c)} ${f(d)} L${f(e)} ${f(g)} L${f(h)} ${f(k)}Z" fill="${fill}"/>`;
  }).join('');
  const crust = Array.from({ length: 16 }, (_, i) => { const t = Math.PI * 2 * i / 16, x = 50 + 35.5 * Math.cos(t), y = 54 + 13.2 * Math.sin(t); return `<circle cx="${f(x)}" cy="${f(y)}" r="3.2"/>`; }).join('');
  return `
  ${shadow(50, 91, 34)}
  ${s2Line('M42 34 Q39 29 42 24 Q45 20 42 16 M58 34 Q55 29 58 24 Q61 20 58 16', 2.6, '#d4cfe2')}
  <path d="M13 54 L23 80 A27 8 0 0 0 77 80 L87 54Z" fill="#e39a3e"/>
  ${flutes}
  <ellipse cx="50" cy="54" rx="37" ry="14" fill="#f4bd62"/>
  <g fill="#f4bd62">${crust}</g>
  <ellipse cx="50" cy="54" rx="35" ry="12.6" fill="#f7c873"/>
  <ellipse cx="50" cy="53.4" rx="29.5" ry="10.2" fill="#d98d33"/>
  <ellipse cx="50" cy="54.2" rx="28.4" ry="9.4" fill="#ffd451"/>
  <g fill="#e8902e" opacity=".8"><ellipse cx="38" cy="51" rx="8" ry="4"/><ellipse cx="58" cy="50" rx="7" ry="3.4"/><ellipse cx="62" cy="57.6" rx="8" ry="3.6"/><ellipse cx="44" cy="58.4" rx="6.6" ry="3"/><ellipse cx="27" cy="55" rx="3.6" ry="2"/><ellipse cx="73" cy="53" rx="3.4" ry="2"/></g>
  <g fill="#6b3410"><path d="M32.5 51 Q34 47.6 38.6 48 Q43.4 48.6 42.6 51.4 Q41.4 54 37 53.6 Q32 53.4 32.5 51Z"/><path d="M53.4 50 Q54.6 47.4 58.6 47.6 Q62.4 48.2 61.6 50.6 Q60.4 52.4 57 52.2 Q53 52 53.4 50Z"/>
    <path d="M56.6 57.6 Q58 54.8 62.6 55.2 Q67.4 55.8 66.6 58.4 Q65.2 60.6 61 60.2 Q56.2 60 56.6 57.6Z"/><ellipse cx="44" cy="58.4" rx="3.4" ry="1.8"/>
    <ellipse cx="50" cy="53.6" rx="1.9" ry="1.2"/><ellipse cx="27.4" cy="55" rx="1.7" ry="1.1"/><ellipse cx="72.6" cy="53" rx="1.6" ry="1"/></g>
  ${shine(44, 47.6, 5, 1.3, -6, .6)}${shine(22, 64, 1.8, 5, -20, .35)}`;
};

ART['castelo de areia'] = () => {
  const merlons = (x, y, n, w, gap, c) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * (w + gap)}" y="${y}" width="${w}" height="7" rx="2" fill="${c}"/>`).join('');
  return `
  ${shadow(50, 91, 44)}
  <path d="M50 14 V40" stroke="#9a6337" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M51 14 Q60 15 66 19 Q60 22 51 24Z" fill="#ff4f5e"/><path d="M51 20 Q58 21 66 19 Q60 22 51 24Z" fill="#e23649"/>
  ${merlons(34, 34, 4, 6, 2.7, '#f6d38b')}
  <rect x="34" y="39" width="32" height="44" rx="3" fill="#f6d38b"/><rect x="58" y="39" width="8" height="44" fill="#e8bd6c"/>
  <path d="M44 83 V70 Q44 64 50 64 Q56 64 56 70 V83Z" fill="#c9954f"/>
  <rect x="47" y="47" width="6" height="8" rx="3" fill="#c9954f"/>
  ${merlons(66, 46, 3, 5.4, 2.4, '#f6d38b')}
  <rect x="66" y="51" width="21" height="33" rx="3" fill="#f6d38b"/><rect x="80" y="51" width="7" height="33" fill="#e8bd6c"/>
  <rect x="74" y="60" width="5" height="7" rx="2.5" fill="#c9954f"/>
  <path d="M17 52 H33 L37 84 H13Z" fill="#f6d38b"/><path d="M28 52 H33 L37 84 H31Z" fill="#e8bd6c"/>
  <rect x="15.4" y="49" width="19.2" height="4.6" rx="2" fill="#fbe1a8"/>
  ${s2Line('M16.2 61 H33.8 M15.2 69 H34.8 M14.2 77 H35.8', 1.8, '#e3b467')}
  <path d="M6 88 Q8 80 22 80 H78 Q92 80 94 88 Q94 91 90 91 H10 Q6 91 6 88Z" fill="#f6d38b"/>
  <path d="M6 88 Q30 85 94 88 Q94 91 90 91 H10 Q6 91 6 88Z" fill="#e8bd6c"/>
  ${shine(39, 46, 1.8, 6, 0, .5)}${shine(70, 58, 1.6, 4.6, 0, .5)}
  <g fill="#e3b467"><circle cx="40" cy="76" r="1"/><circle cx="62" cy="70" r="1"/><circle cx="20" cy="86" r="1.1"/><circle cx="74" cy="78" r="1"/></g>
  <path d="M80 86 Q83 81 86 86Z" fill="#ff9eb5"/>`;
};

ART['balde'] = () => `
  ${shadow(48, 91, 38)}
  <ellipse cx="42" cy="42" rx="25" ry="7" fill="#c42e40"/>
  <ellipse cx="42" cy="44.5" rx="21" ry="4.4" fill="#f6d38b"/>
  <path d="M17 42 L24 84 Q25 88 29 88 H55 Q59 88 60 84 L67 42 A25 7 0 0 1 17 42Z" fill="#ff4f5e"/>
  <path d="M67 42 L60 84 Q59 88 55 88 H48 Q54 84 56 70 L59 48 Q64 46 67 42Z" fill="#e23649"/>
  <path d="M17 42 A25 7 0 0 0 67 42 V46 A25 7 0 0 1 17 46Z" fill="#ffc93c"/>
  <path d="M17 42 A25 7 0 0 1 67 42" stroke="#ffc93c" stroke-width="3.4" fill="none"/>
  <path d="M18 46 Q6 14 42 12 Q78 14 66 46" stroke="#ffc93c" stroke-width="3" stroke-linecap="round" fill="none"/>
  <path d="M42 58 L44.6 63.6 L50.6 64.2 L46 68 L47.4 74 L42 71 L36.6 74 L38 68 L33.4 64.2 L39.4 63.6Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
  ${shine(25, 58, 2.4, 9, -8, .4)}
  <g transform="translate(80 89) rotate(-16)">
    <rect x="-2.4" y="-60" width="4.8" height="44" rx="2.4" fill="#4aa8ff"/><rect x="0" y="-60" width="2.4" height="44" rx="1.2" fill="#3d8fe0"/>
    <rect x="-6.5" y="-64" width="13" height="6.4" rx="3.2" fill="#3d8fe0"/>
    <path d="M-9 -22 Q-9 -24 -7 -24 H7 Q9 -24 9 -22 V-9 Q9 0 0 0 Q-9 0 -9 -9Z" fill="#4aa8ff"/>
    <path d="M4 -24 H7 Q9 -24 9 -22 V-9 Q9 0 0 0 Q6 -4 4 -24Z" fill="#3d8fe0"/>
    ${shine(-4.6, -16, 1.6, 4.6, 0, .5)}</g>`;

// A tall, narrow Lisbon house covered in blue-and-white tiles, with an orange tiled roof and a balcony.
ART['casa-lisboa'] = () => {
  let tiles = '', dots = '';
  for (let y = 30; y < 90; y += 8) for (let x = 24; x < 76; x += 8) {
    tiles += `M${x + 4} ${y + 1.6} L${x + 6.4} ${y + 4} L${x + 4} ${y + 6.4} L${x + 1.6} ${y + 4}Z`;
    dots += `<circle cx="${x}" cy="${y}" r="1.2"/>`;
  }
  const win = (x, y, h = 13) => `<rect x="${x - 1.5}" y="${y - 1.5}" width="13" height="${h + 3}" rx="2" fill="#fff"/><rect x="${x}" y="${y}" width="10" height="${h}" rx="1.4" fill="#bfe8ff"/>
    <path d="M${x + 5} ${y} V${y + h}" stroke="#fff" stroke-width="1.4"/><path d="M${x + 1.4} ${y + h * .55} L${x + 3.6} ${y + 1.6}" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`;
  return `
  ${shadow(50, 91, 32)}
  <rect x="24" y="26" width="52" height="65" fill="#f6fbff"/>
  <path d="${tiles}" fill="#4a8ae6"/><g fill="#94bdf2">${dots}</g>
  <rect x="68" y="26" width="8" height="65" fill="#1d3f8f" opacity=".1"/>
  <rect x="22" y="26" width="3.6" height="65" fill="#fff"/><rect x="74.4" y="26" width="3.6" height="65" fill="#e6ecf7"/>
  <path d="M16 27 L28 10 H72 L84 27Z" fill="#ec7a42"/>
  ${s2Line('M22.4 18 Q26 20 29.6 18 Q33.2 20 36.8 18 Q40.4 20 44 18 Q47.6 20 51.2 18 Q54.8 20 58.4 18 Q62 20 65.6 18 Q69.2 20 72.8 18 Q76.4 20 78 18', 1.8, '#c95a28')}
  ${shine(36, 14, 7, 1.4, 0, .4)}
  <rect x="18" y="25" width="64" height="5" rx="2" fill="#fff"/><rect x="18" y="28" width="64" height="2" fill="#e6ecf7"/>
  ${win(31, 36)}${win(59, 36)}
  <rect x="38" y="52" width="24" height="19" rx="2" fill="#fff"/><rect x="40" y="53.6" width="20" height="17.4" rx="1.4" fill="#4aa8ff"/>
  <path d="M50 53.6 V71" stroke="#fff" stroke-width="1.4"/>
  <rect x="34" y="70" width="32" height="3.4" rx="1.5" fill="#c9c3d9"/>
  <g stroke="#3b3355" stroke-width="1.4" stroke-linecap="round"><path d="M35 61 H65 M35 61 V70 M65 61 V70 M40 61 V70 M45 61 V70 M50 61 V70 M55 61 V70 M60 61 V70"/></g>
  <circle cx="40" cy="60" r="2.6" fill="#ff4f5e"/><circle cx="44.6" cy="59" r="2.2" fill="#ff7fa8"/><path d="M38 61 Q42 58 47 61" stroke="#47b356" stroke-width="1.6" fill="none"/>
  <path d="M43 91 V81 Q43 75 50 75 Q57 75 57 81 V91Z" fill="#fff"/><path d="M45 91 V81.4 Q45 77 50 77 Q55 77 55 81.4 V91Z" fill="#3fa94f"/>
  <circle cx="53" cy="85" r="1" fill="#ffc93c"/>
  ${win(28, 77, 10)}${win(62, 77, 10)}`;
};

ART['guarda-sol'] = () => {
  const hem = [12, 24.7, 37.3, 50, 62.7, 75.3, 88], top = [50, 12];
  const ctrl = x => [50 + (x - 50) * .82, 14.5 + Math.abs(x - 50) * .06];
  const stripe = i => {
    const a = hem[i], b = hem[i + 1], [ca, cy1] = ctrl(a), [cb, cy2] = ctrl(b);
    const fill = i % 2 ? (i > 3 ? '#e6e9f4' : '#fff') : (i > 3 ? '#e23649' : '#ff4f5e');
    return `<path d="M${top[0]} ${top[1]} Q${ca.toFixed(1)} ${cy1.toFixed(1)} ${a} 44 Q${((a + b) / 2).toFixed(1)} 50 ${b} 44 Q${cb.toFixed(1)} ${cy2.toFixed(1)} ${top[0]} ${top[1]}Z" fill="${fill}"/>`;
  };
  return `
  ${shadow(50, 91, 34)}
  <ellipse cx="51" cy="87" rx="26" ry="5" fill="#e8bd6c"/><ellipse cx="51" cy="86" rx="22" ry="3.6" fill="#f6d38b"/>
  <g transform="rotate(6 50 86)">
  <rect x="48" y="18" width="4.4" height="70" rx="2.2" fill="#f1eef8"/><rect x="50.4" y="18" width="2" height="70" rx="1" fill="#c9c3d9"/>
  ${Array.from({ length: 6 }, (_, i) => stripe(i)).join('')}
  ${shine(32, 24, 6, 2.4, -40, .4)}
  <circle cx="50" cy="11" r="3.4" fill="#ffc93c"/></g>`;
};

ART['farol'] = () => {
  const band = (y1, y2, c) => {
    const w = y => 11 + (y - 34) * .14;
    return `<path d="M${(50 - w(y1)).toFixed(1)} ${y1} H${(50 + w(y1)).toFixed(1)} L${(50 + w(y2)).toFixed(1)} ${y2} H${(50 - w(y2)).toFixed(1)}Z" fill="${c}"/>`;
  };
  return `
  ${shadow(50, 91, 34)}
  <path d="M30 34 L4 20 V46Z M70 34 L96 20 V46Z" fill="#fff2a8" opacity=".55"/>
  ${band(34, 47, '#ff4f5e')}${band(47, 60, '#fff')}${band(60, 73, '#ff4f5e')}${band(73, 86, '#fff')}
  <path d="M55 34 H61 L68.3 86 H59 Q61 60 55 34Z" fill="#2d1b69" opacity=".1"/>
  <path d="M46 86 V79 Q46 75 50 75 Q54 75 54 79 V86Z" fill="#3b3355"/>
  <rect x="47.6" y="51" width="4.8" height="6" rx="2.4" fill="#3b3355"/>
  <rect x="35" y="31" width="30" height="4.6" rx="2" fill="#3b3355"/>
  ${s2Line('M37 31 V27 M43 31 V27 M50 31 V27 M57 31 V27 M63 31 V27 M36.4 27 H63.6', 1.4, '#3b3355')}
  <rect x="41" y="16" width="18" height="15" rx="2" fill="#ffe066"/>
  <circle cx="50" cy="23.5" r="9" fill="#fff6c2" opacity=".7"/>
  ${s2Line('M47 16 V31 M53 16 V31', 1.4, '#3b3355')}
  <path d="M39 17 Q39 7 50 7 Q61 7 61 17Z" fill="#ff4f5e"/><path d="M61 17 Q61 8 52 7 Q57 10 56 17Z" fill="#e23649"/>
  <circle cx="50" cy="5.4" r="2.2" fill="#3b3355"/>
  <path d="M28 91 Q24 84 30 81 Q36 77 44 82 H56 Q64 77 70 81 Q76 84 72 91Z" fill="#9c93b8"/>
  <path d="M28 91 Q40 87 50 89 Q62 87 72 91Z" fill="#7e759c"/>
  ${shine(42, 40, 1.6, 4, 0, .5)}`;
};

// A simple pastel town house with an orange roof, for the Lisbon skyline; `tiles` gives it azulejos.
const s2Town = (x, y, w, h, c, dark, tiles = false) => {
  let t = '';
  if (tiles) for (let v = y + 2; v < y + h - 2; v += 4.4) for (let u = x + 1.6; u < x + w - 1; u += 4.4) t += `M${(u + 1.4).toFixed(1)} ${v.toFixed(1)} l1.4 1.4 l-1.4 1.4 l-1.4 -1.4Z`;
  return `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>${t ? `<path d="${t}" fill="#4a8ae6"/>` : ''}<rect x="${x + w * .72}" y="${y}" width="${(w * .28).toFixed(1)}" height="${h}" fill="${dark}" opacity="${tiles ? .35 : 1}"/>
  <path d="M${x - 2} ${y + 1} L${x + 3} ${y - 6} H${x + w - 3} L${x + w + 2} ${y + 1}Z" fill="#ec7a42"/><path d="M${x - 2} ${y + 1} H${x + w + 2} L${x + w + 1} ${y - .6} H${x - 1}Z" fill="#c95a28"/>
  <rect x="${(x + w * .18).toFixed(1)}" y="${y + 4}" width="${(w * .26).toFixed(1)}" height="${(w * .34).toFixed(1)}" rx="1" fill="#fff"/><rect x="${(x + w * .56).toFixed(1)}" y="${y + 4}" width="${(w * .26).toFixed(1)}" height="${(w * .34).toFixed(1)}" rx="1" fill="#fff"/>`;
};
const s2Patch = (cx, cy, rx, ry, top, rim) => `<ellipse cx="${cx}" cy="${cy + 2.5}" rx="${rx}" ry="${ry}" fill="${rim}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${top}"/>`;
const s2Put = (id, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${ART[id]()}</g>`;
// The top of an ellipse with a scalloped edge, for water seen behind a patch of sand.
const s2WavyDome = (cx, cy, rx, ry, n, amp, fill) => {
  const at = (t, k = 0) => `${(cx + (rx + k) * Math.cos(t)).toFixed(1)} ${(cy + (ry + k) * Math.sin(t)).toFixed(1)}`;
  let d = `M${cx - rx} ${cy + 8} L${at(Math.PI)}`;
  for (let i = 0; i < n; i++) d += ` Q${at(Math.PI + (i + .5) * Math.PI / n, amp)} ${at(Math.PI + (i + 1) * Math.PI / n)}`;
  return `<path d="${d} L${cx + rx} ${cy + 8}Z" fill="${fill}"/>`;
};
// A starfish for the beach.
const s2Starfish = (cx, cy, R) => {
  const pts = Array.from({ length: 10 }, (_, i) => { const a = (-90 + i * 36) * Math.PI / 180, k = i % 2 ? R * .45 : R; return `${(cx + k * Math.cos(a)).toFixed(1)} ${(cy + k * Math.sin(a)).toFixed(1)}`; }).join(' ');
  return `<polygon points="${pts}" fill="#ff9a3c" stroke="#ff9a3c" stroke-width="${(R * .3).toFixed(1)}" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="${(R * .18).toFixed(1)}" fill="#ffc93c"/>`;
};

ART['lisboa'] = () => `
  ${s2Patch(50, 80, 47, 12, '#efe2cf', '#d6c2a6')}
  <path d="M3 80 Q5 44 28 36 Q42 31 51 36 Q66 24 97 48 V80Z" fill="#8fd873"/>
  <path d="M97 48 Q80 34 66 33 Q84 44 88 80 H97Z" fill="#5fbf55" opacity=".5"/>
  ${s2Town(6, 47, 14, 32, '#ffd36b', '#f5b942')}${s2Town(21, 36, 14, 43, '#ff9eb5', '#f07aa0')}
  ${s2Town(36, 25, 15, 54, '#f6fbff', '#9fc4f0', true)}${s2Town(52, 32, 14, 47, '#fff3df', '#f2dcc0')}
  ${s2Town(67, 40, 14, 39, '#ffb38a', '#f59a6a')}${s2Town(82, 49, 13, 30, '#a8e6cf', '#7fd3b5')}
  <g transform="translate(21 36) scale(.58)">${s2Tram(false)}</g>`;

ART['praia'] = () => `
  ${s2WavyDome(50, 72, 46, 23, 7, 3.4, '#3d9be8')}${s2WavyDome(50, 74, 46, 17, 7, 3, '#59b8ff')}
  ${s2Line('M30 56 q4 -2.4 8 0 M60 55 q4 -2.4 8 0 M14 66 q4 -2.4 8 0', 2, '#bfe6ff')}
  <ellipse cx="50" cy="77" rx="47.5" ry="15.8" fill="#fff"/>
  ${s2Patch(50, 79, 47, 13.6, '#f6d38b', '#e3b467')}
  ${s2Put('guarda-sol', 2, 12, .62)}
  ${s2Put('balde', 52, 45, .42)}
  ${s2Starfish(38, 84, 5)}
  <g fill="#e3b467"><circle cx="20" cy="80" r="1"/><circle cx="54" cy="88" r="1"/><circle cx="84" cy="84" r="1.1"/></g>`;

// ---------- The bear's snack ----------
const s2Plate = () => `
  ${shadow(50, 91, 42)}
  <ellipse cx="50" cy="78" rx="44" ry="12" fill="#bcd2ee"/>
  <ellipse cx="50" cy="75" rx="44" ry="12" fill="#fff"/>
  <ellipse cx="50" cy="75" rx="40" ry="10.4" fill="none" stroke="#8ec5ff" stroke-width="1.8"/>
  <ellipse cx="50" cy="76" rx="28" ry="6.4" fill="#e8f1fc"/>
  ${shine(24, 71, 5, 1.4, -10, .9)}`;

ART['prato'] = () => `
  ${s2Plate()}
  ${s2Cookie(50, 69, 19, 7.4, 4.6)}${s2Cookie(48, 60, 18, 7, 4.6)}${s2Cookie(51, 51, 17, 6.6, 4.4)}
  <g transform="rotate(-62 74 60)">${s2Cookie(74, 60, 14, 12.6, 3.6)}</g>`;

ART['prato-vazio'] = () => `
  ${s2Plate()}
  <g fill="#e0a35c"><ellipse cx="41" cy="75" rx="2.6" ry="1.7"/><ellipse cx="56" cy="77.4" rx="2.2" ry="1.5"/><ellipse cx="61" cy="73.6" rx="1.7" ry="1.2"/><ellipse cx="47" cy="78.4" rx="1.5" ry="1"/></g>
  <g fill="#b8732f"><ellipse cx="51" cy="75" rx="1.5" ry="1"/><ellipse cx="35.6" cy="77.4" rx="1.3" ry=".9"/><ellipse cx="66" cy="76.6" rx="1.2" ry=".8"/></g>`;
