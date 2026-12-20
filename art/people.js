// Palavrinhas illustrations: people.
// The family are head-and-shoulders busts drawn like 'mãe' in art.js. The body parts use one
// child's head, with a yellow glow ring around the part being taught, so a toddler sees which one.

// A yellow glow ring, the "look here" marker for the body-part pictures.
const pplGlow = (cx, cy, rx, ry = rx) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ffd23f" opacity=".25"/>` +
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#ffd23f" stroke-width="3.2"/>`;
// A little four-pointed sparkle.
const pplSparkle = (x, y, s = 4, fill = '#ffd23f') =>
  `<path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z" fill="${fill}"/>`;

// The child used for 'olhos', 'nariz' and 'boca'; `part` picks which feature is shown off.
const pplKid = part => `
  ${shadow(50, 92, 28)}
  <path d="M24 92 Q24 74 40 69 H60 Q76 74 76 92Z" fill="#3cc6b4"/>
  <path d="M60 69 Q76 74 76 92 H63 Q65 79 58 72Z" fill="#27a898"/>
  <path d="M43 64 H57 V71 Q50 75 43 71Z" fill="#e5a57e"/>
  <path d="M40 69 Q50 78 60 69 L62.5 71 Q50 82 37.5 71Z" fill="#27a898"/>
  <ellipse cx="50" cy="43" rx="25" ry="26" fill="#f0bf98"/>
  <ellipse cx="25.5" cy="46" rx="4.4" ry="5.8" fill="#e5a57e"/><ellipse cx="74.5" cy="46" rx="4.4" ry="5.8" fill="#e5a57e"/>
  <path d="M25.5 44 Q22 12 50 12 Q78 12 74.5 44 Q72 34 68 29 Q64 34 57 31 Q51 36 44 31 Q37 35 32 29 Q28 34 25.5 44Z" fill="#b5784a"/>
  <path d="M68 29 Q72 34 74.5 44 Q76 26 66 17 Q71 24 68 29Z" fill="#9a6237"/>
  <path d="M45 14 Q45 4 56 5 Q50 8 52 14Z" fill="#b5784a"/>
  <path d="M36 18 Q43 14 50 15" stroke="#d39a68" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  ${part === 'olhos' ? pplGlow(39.5, 44, 9.4) + pplGlow(60.5, 44, 9.4) + eyes(39.5, 60.5, 44, 5) : eyes(40, 60, 44, 3.8)}
  ${cheek(33, 54, 3.8)}${cheek(67, 54, 3.8)}
  ${part === 'nariz' ? `
  ${pplGlow(50, 51.5, 7.6)}
  <ellipse cx="50" cy="52" rx="3.8" ry="3.1" fill="#e09a72"/>
  <ellipse cx="48.8" cy="50.8" rx="1.4" ry="1" fill="#fff" opacity=".55"/>` : ''}
  ${part === 'boca' ? `
  ${pplGlow(50, 61.5, 12, 8.6)}
  <path d="M42.5 57 H57.5 Q57.5 66.5 50 66.5 Q42.5 66.5 42.5 57Z" fill="#b83a50"/>
  <path d="M44 57 H56 Q56 59.6 54 59.6 H46 Q44 59.6 44 57Z" fill="#fff"/>
  <ellipse cx="50" cy="63.4" rx="4.4" ry="2.6" fill="#ff8fa3"/>` : smile(50, part === 'nariz' ? 61.5 : 58, 5.5, 2.2)}
  ${part === 'olhos' ? pplSparkle(24, 32, 3.6) + pplSparkle(77, 33, 3) : ''}`;

// ---------- Family ----------
ART['pai'] = () => `
  ${shadow(50, 92, 33)}
  <path d="M17 92 Q17 71 36 66 H64 Q83 71 83 92Z" fill="#4d9de0"/>
  <path d="M64 66 Q83 71 83 92 H68 Q70 78 62 70Z" fill="#3a82c4"/>
  ${shine(28, 76, 6, 3, -40, .35)}
  <path d="M42 62 H58 V70 Q50 76 42 70Z" fill="#e5a57e"/>
  <path d="M38 66 L50 74 L45 81 L35 69Z" fill="#fff"/><path d="M62 66 L50 74 L55 81 L65 69Z" fill="#e8eef8"/>
  <ellipse cx="50" cy="40" rx="22" ry="24" fill="#f0bf98"/>
  <ellipse cx="27.5" cy="42" rx="4" ry="5.5" fill="#e5a57e"/><ellipse cx="72.5" cy="42" rx="4" ry="5.5" fill="#e5a57e"/>
  <path d="M28 44 Q27 66 50 66 Q73 66 72 44 Q70 54 62 56 Q56 53 50 54 Q44 53 38 56 Q30 54 28 44Z" fill="#5a3626"/>
  <path d="M27.5 40 Q24 11 50 10 Q76 11 72.5 40 Q71 30 67 26 Q56 28 46 22 Q42 29 33 28 Q29 32 27.5 40Z" fill="#5a3626"/>
  <path d="M38 15 Q46 12 54 13" stroke="#7d5240" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <path d="M36 35 Q40 33 45 34.5" stroke="#5a3626" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <path d="M55 34.5 Q60 33 64 35" stroke="#5a3626" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  ${eyes(41, 59, 42, 3.6)}
  ${cheek(35, 50, 3.4)}${cheek(65, 50, 3.4)}
  <path d="M43.5 56 Q50 55 56.5 56 Q56 62.5 50 62.5 Q44 62.5 43.5 56Z" fill="#c2455a"/>
  <path d="M44.5 56 H55.5 Q55 58.4 53 58.4 H47 Q45 58.4 44.5 56Z" fill="#fff"/>`;

ART['avó'] = () => `
  ${shadow(50, 92, 30)}
  <path d="M22 92 Q22 70 38 66 H62 Q78 70 78 92Z" fill="#9b6bd1"/>
  <path d="M62 66 Q78 70 78 92 H64 Q66 78 60 70Z" fill="#7f52b8"/>
  <path d="M40 66 H60 L50 84Z" fill="#fff4e0"/>
  <path d="M42 62 H58 L56 70 Q50 74 44 70Z" fill="#e5a57e"/>
  <circle cx="44" cy="80" r="1.8" fill="#ffd166"/><circle cx="44" cy="87" r="1.8" fill="#ffd166"/>
  ${shine(31, 77, 5, 3, -40, .35)}
  <circle cx="50" cy="13" r="10" fill="#ebe6f3"/>
  <path d="M59 17 Q56 23 48 23 Q56 18 57 9 Q60 12 59 17Z" fill="#d4cce3"/>
  <ellipse cx="50" cy="41" rx="22" ry="24" fill="#f3cba8"/>
  <ellipse cx="27.5" cy="45" rx="4" ry="5.5" fill="#e8b08a"/><ellipse cx="72.5" cy="45" rx="4" ry="5.5" fill="#e8b08a"/>
  <path d="M25 46 Q20 16 50 16 Q80 16 75 46 Q74 34 66 29 Q58 25 50 31 Q42 25 34 29 Q26 34 25 46Z" fill="#ebe6f3"/>
  <path d="M68 22 Q76 30 75 46 Q74 35 67 29.5 Q70 26 68 22Z" fill="#d4cce3"/>
  <path d="M34 22 Q41 18 48 18.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  ${shine(45, 10, 3.6, 2.2, -30, .8)}
  <circle cx="41" cy="43" r="6.6" fill="#fff" opacity=".35"/><circle cx="59" cy="43" r="6.6" fill="#fff" opacity=".35"/>
  ${eyes(41, 59, 43, 3.2)}
  <path d="M34.4 43 A6.6 6.6 0 1 0 47.6 43 A6.6 6.6 0 1 0 34.4 43Z M52.4 43 A6.6 6.6 0 1 0 65.6 43 A6.6 6.6 0 1 0 52.4 43Z M47.6 42 Q50 40 52.4 42" stroke="#a0522d" stroke-width="2" stroke-linecap="round" fill="none"/>
  ${cheek(34, 53, 3.6)}${cheek(66, 53, 3.6)}
  ${smile(50, 54, 5.5, 2.2)}`;

ART['avô'] = () => `
  ${shadow(50, 92, 32)}
  <path d="M19 92 Q19 70 37 66 H63 Q81 70 81 92Z" fill="#c8925a"/>
  <path d="M63 66 Q81 70 81 92 H66 Q68 78 61 70Z" fill="#a8743f"/>
  <path d="M40 66 H60 L50 86Z" fill="#bfe8ff"/>
  <path d="M42 62 H58 L56 70 Q50 74 44 70Z" fill="#e5a57e"/>
  <path d="M40 66 L50 73 L45 77Z" fill="#fff"/><path d="M60 66 L50 73 L55 77Z" fill="#fff"/>
  <circle cx="46.5" cy="83" r="1.8" fill="#7a4a2a"/><circle cx="45" cy="89" r="1.8" fill="#7a4a2a"/>
  ${shine(29, 77, 5, 3, -40, .35)}
  <circle cx="27.5" cy="31" r="6" fill="#f7f4ef"/><circle cx="24" cy="38.5" r="6" fill="#f7f4ef"/><circle cx="25.5" cy="46.5" r="5.4" fill="#f7f4ef"/>
  <circle cx="72.5" cy="31" r="6" fill="#f7f4ef"/><circle cx="76" cy="38.5" r="6" fill="#f7f4ef"/><circle cx="74.5" cy="46.5" r="5.4" fill="#f7f4ef"/>
  <path d="M82 38.5 A6 6 0 0 1 77 44.4 A5.4 5.4 0 0 1 74.5 51.9 Q78 46 76.5 44 Q80.5 42 82 38.5Z" fill="#e6dfd4"/>
  <ellipse cx="50" cy="40" rx="22" ry="24" fill="#f3cba8"/>
  <ellipse cx="27.5" cy="45" rx="4" ry="5.5" fill="#e8b08a"/><ellipse cx="72.5" cy="45" rx="4" ry="5.5" fill="#e8b08a"/>
  ${shine(42, 24, 8, 4.5, -25, .55)}
  <path d="M35 34 Q40 30 46 33.5" stroke="#f6f3ee" stroke-width="3.4" stroke-linecap="round" fill="none"/>
  <path d="M54 33.5 Q60 30 65 34" stroke="#f6f3ee" stroke-width="3.4" stroke-linecap="round" fill="none"/>
  ${eyes(41, 59, 41, 3.4)}
  ${cheek(34, 49, 3.6)}${cheek(66, 49, 3.6)}
  <ellipse cx="50" cy="49" rx="4" ry="3.4" fill="#e8a882"/>
  ${smile(50, 57.5, 5, 2.2)}
  <path d="M35 55 Q41 48 50 52 Q59 48 65 55 Q60 58.5 54 56 Q50 54.5 46 56 Q40 58.5 35 55Z" fill="#f6f3ee"/>
  <path d="M65 55 Q60 58.5 54 56 Q50 54.5 46 56 Q40 58.5 35 55 Q42 56.5 50 54 Q58 56.5 65 55Z" fill="#e6dfd4"/>`;

ART['bebé'] = () => `
  ${shadow(50, 92, 22)}
  <path d="M29 92 Q29 75 42 72 H58 Q71 75 71 92Z" fill="#ffe27a"/>
  <path d="M58 72 Q71 75 71 92 H61 Q63 81 56 75Z" fill="#f5c84c"/>
  ${shine(36, 80, 4, 2.4, -40, .5)}
  <circle cx="50" cy="84" r="1.7" fill="#fff"/><circle cx="50" cy="90" r="1.7" fill="#fff"/>
  <ellipse cx="50" cy="45" rx="27" ry="26" fill="#f0bf98"/>
  <ellipse cx="23.5" cy="48" rx="4.4" ry="5.6" fill="#e5a57e"/><ellipse cx="76.5" cy="48" rx="4.4" ry="5.6" fill="#e5a57e"/>
  <path d="M67.4 25.1 A27 26 0 0 1 59.2 69.4 Q72 54 67.4 25.1Z" fill="#e5a57e" opacity=".6"/>
  ${shine(36, 30, 7, 4, -35, .4)}
  <path d="M50 20 Q46 10 53 9 Q59 9.5 57.5 15 Q56 18.5 52.5 16.5" stroke="#c48a58" stroke-width="3.4" stroke-linecap="round" fill="none"/>
  ${eyes(39, 61, 48, 4.4)}
  ${cheek(31.5, 58, 4.4)}${cheek(68.5, 58, 4.4)}
  <path d="M40 61 Q50 55 60 61 Q60 67 50 66.5 Q40 67 40 61Z" fill="#7ec8f0"/>
  <path d="M60 61 Q60 67 50 66.5 Q57 64 60 61Z" fill="#5aaed8"/>
  <circle cx="50" cy="66" r="4" fill="none" stroke="#ff8fa3" stroke-width="2.4"/>
  <circle cx="50" cy="61.5" r="2.4" fill="#ff8fa3"/>`;

// ---------- Body parts ----------
ART['olhos'] = () => pplKid('olhos');
ART['nariz'] = () => pplKid('nariz');
ART['boca'] = () => pplKid('boca');

ART['dentes'] = () => {
  const top = [[24, 43, 8, 10], [33, 41.5, 8.5, 12], [42, 40.5, 7.6, 13], [50.4, 40.5, 7.6, 13], [58.5, 41.5, 8.5, 12], [68, 43, 8, 10]];
  const low = [[31, 66, 8, 7], [40, 67.5, 9.6, 7], [50.4, 67.5, 9.6, 7], [61, 66, 8, 7]];
  const tooth = ([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff"/>`;
  return `
  <path d="M6 40 Q20 26 36 30 Q44 32 50 30 Q56 32 64 30 Q80 26 94 40 Q88 84 50 86 Q12 84 6 40Z" fill="#ff6f86"/>
  <path d="M94 40 Q88 84 50 86 Q30 85 18 72 Q40 82 62 78 Q86 70 94 40Z" fill="#e8506b"/>
  ${shine(26, 34, 8, 2.6, -14, .5)}
  <path d="M15 42 Q50 34 85 42 Q80 76 50 78 Q20 76 15 42Z" fill="#7a2338"/>
  <path d="M15 42 Q50 34 85 42 Q84 48 78 49 Q50 42 22 49 Q16 48 15 42Z" fill="#ff8fa3"/>
  ${top.map(tooth).join('')}
  <ellipse cx="50" cy="70" rx="20" ry="8" fill="#ff8fa3"/>
  <path d="M50 64 V72" stroke="#e8687f" stroke-width="1.8" stroke-linecap="round"/>
  ${low.map(tooth).join('')}
  ${pplSparkle(88, 18, 5)}${pplSparkle(13, 82, 3.6)}`;
};

// One open hand, palm towards us, thumb on its right; drawn round (0, 0).
const pplHand = () => `
  <rect x="-12" y="17" width="24" height="12" rx="5" fill="#4d9de0"/>
  <rect x="-12" y="24" width="24" height="5" rx="2.5" fill="#3a82c4"/>
  <rect x="-3.6" y="-12.5" width="7.4" height="15" rx="3.7" transform="translate(10 8) rotate(36)" fill="#f0bf98"/>
  <rect x="-12.6" y="-15" width="6.2" height="20" rx="3.1" fill="#f0bf98"/>
  <rect x="-6.2" y="-20.5" width="6.2" height="24" rx="3.1" fill="#f0bf98"/>
  <rect x="0.2" y="-22" width="6.2" height="26" rx="3.1" fill="#f0bf98"/>
  <rect x="6.6" y="-18.5" width="6" height="22" rx="3" fill="#f0bf98"/>
  <rect x="-12.6" y="-6" width="25.2" height="25" rx="11" fill="#f0bf98"/>
  <path d="M-12.5 9 Q-11 19 0 19 Q11 19 12.5 9 Q12 16 4 17 Q-8 18 -12.5 9Z" fill="#e5a57e"/>
  <path d="M-5 9 Q0 12 6 8" stroke="#e5a57e" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  ${shine(-5, 0, 4, 2.6, -30, .5)}`;

ART['mãos'] = () => `
  <g transform="translate(28 51) rotate(-13) scale(-1.22 1.22)">${pplHand()}</g>
  <g transform="translate(72 51) rotate(13) scale(1.22)">${pplHand()}</g>
  <path d="M9 30 Q7 22 12 16" stroke="#ffc233" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <path d="M15 23 Q15 19 18 16" stroke="#ffc233" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <path d="M91 30 Q93 22 88 16" stroke="#ffc233" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <path d="M85 23 Q85 19 82 16" stroke="#ffc233" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;

// One bare foot seen from above, toes up, big toe on its right; drawn round (0, 0).
const pplToe = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f0bf98"/><ellipse cx="${x}" cy="${y - r * .38}" rx="${r * .5}" ry="${r * .4}" fill="#ffe3d2"/>`;
const pplFoot = () => `
  <path d="M0 28 Q-12.5 28 -12.5 17 Q-13.5 6 -15.5 -4 Q-16 -15 -2 -15.5 Q12 -16 14.5 -7 Q16 2 13 12 Q11.5 20 9.5 24 Q6.5 28 0 28Z" fill="#f0bf98"/>
  <path d="M-12.5 13 Q-12 28 0 28 Q6.5 28 9.5 24 Q4 26.5 -2 25.5 Q-10 23 -12.5 13Z" fill="#e5a57e"/>
  ${shine(-8.5, -4, 2.6, 4.6, 10, .4)}
  ${pplToe(-13.6, -11, 3.3)}${pplToe(-10.2, -16.6, 3.7)}${pplToe(-5, -20.2, 4.1)}${pplToe(1, -21.6, 4.5)}${pplToe(8.6, -19.6, 6.3)}`;

ART['pés'] = () => `
  <g transform="translate(32 55) rotate(-7) scale(1.26)">${pplFoot()}</g>
  <g transform="translate(68 55) rotate(7) scale(-1.26 1.26)">${pplFoot()}</g>`;
