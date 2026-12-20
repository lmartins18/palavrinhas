// Palavrinhas illustrations. Every picture in the learning game is drawn here as SVG, in one style:
// flat, chunky and rounded, no outlines, one darker shade and one soft highlight per part, a soft
// shadow on the ground, and friendly faces with glinting eyes and pink cheeks. Each drawing is a
// function returning the inside of a 100×100 SVG; things that stand sit on the shadow at y≈91.
// The drawings themselves live in art/*.js, one file per family of things.

const ART = {};
const INK = '#2a1f3d';

// Shared pieces, so every animal, person and thing looks like it belongs to the same book.
const shadow = (cx = 50, cy = 91, rx = 32) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${(rx * .16).toFixed(1)}" fill="#2d1b69" opacity=".13"/>`;
const eye = (x, y, r = 3.8) => `<ellipse cx="${x}" cy="${y}" rx="${r * .86}" ry="${r}" fill="${INK}"/><circle cx="${x + r * .32}" cy="${y - r * .38}" r="${r * .36}" fill="#fff"/>`;
const eyes = (x1, x2, y, r) => eye(x1, y, r) + eye(x2, y, r);
const cheek = (x, y, r = 3.6) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .68}" fill="#ff7f9c" opacity=".5"/>`;
const smile = (x, y, w = 5, sw = 2) => `<path d="M${x - w} ${y} Q${x} ${y + w * .95} ${x + w} ${y}" stroke="${INK}" stroke-width="${sw}" stroke-linecap="round" fill="none"/>`;
const shine = (x, y, rx, ry, rot = -30, o = .45) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="#fff" opacity="${o}"/>`;

// The picture for `id` as an <svg>, or '' when there is no drawing for it.
function art(id, cls = '') {
  const draw = ART[id];
  return draw ? `<svg class="pic ${cls}" viewBox="0 0 100 100" aria-hidden="true">${draw()}</svg>` : '';
}

// ---------- Reference drawings: the rest of the set follows these ----------
ART['vaca'] = () => `
  ${shadow(52, 91, 36)}
  <path d="M84 52 Q94 58 90 72" stroke="#efe6da" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="90" cy="73" rx="3.6" ry="4.6" fill="#4a3b32"/>
  <rect x="66" y="66" width="9" height="24" rx="4.5" fill="#e8ddcf"/><rect x="66" y="85" width="9" height="5" rx="2" fill="#4a3b32"/>
  <rect x="38" y="66" width="9" height="24" rx="4.5" fill="#e8ddcf"/><rect x="38" y="85" width="9" height="5" rx="2" fill="#4a3b32"/>
  <rect x="31" y="44" width="57" height="32" rx="16" fill="#fffaf3"/>
  <path d="M31 62 Q60 82 88 62 V60 Q88 76 72 76 H47 Q31 76 31 62Z" fill="#efe6da"/>
  <path d="M58 45 Q70 42 72 52 Q74 62 63 62 Q55 61 55 53Z" fill="#4a3b32"/>
  <path d="M80 47 Q88 50 88 58 Q84 60 80 56Z" fill="#4a3b32"/>
  <ellipse cx="62" cy="76" rx="7" ry="4" fill="#ffb3c1"/>
  <rect x="58" y="68" width="9" height="22" rx="4.5" fill="#fffaf3"/><rect x="58" y="85" width="9" height="5" rx="2" fill="#4a3b32"/>
  <rect x="30" y="68" width="9" height="22" rx="4.5" fill="#fffaf3"/><rect x="30" y="85" width="9" height="5" rx="2" fill="#4a3b32"/>
  <path d="M16 22 Q12 14 18 12 Q20 18 22 22Z" fill="#f4d6a0"/><path d="M40 22 Q44 14 38 12 Q36 18 34 22Z" fill="#f4d6a0"/>
  <ellipse cx="9" cy="33" rx="8" ry="4.5" transform="rotate(-20 9 33)" fill="#fffaf3"/><ellipse cx="10" cy="33" rx="4.5" ry="2.2" transform="rotate(-20 10 33)" fill="#ffb3c1"/>
  <ellipse cx="47" cy="33" rx="8" ry="4.5" transform="rotate(20 47 33)" fill="#fffaf3"/><ellipse cx="46" cy="33" rx="4.5" ry="2.2" transform="rotate(20 46 33)" fill="#ffb3c1"/>
  <ellipse cx="28" cy="38" rx="17" ry="18" fill="#fffaf3"/>
  <path d="M30 21 Q42 22 43 34 Q36 32 33 27Z" fill="#4a3b32"/>
  <ellipse cx="28" cy="52" rx="15" ry="10" fill="#ffc2cc"/>
  <ellipse cx="28" cy="50" rx="11" ry="5" fill="#ffd4db" opacity=".8"/>
  <ellipse cx="22.5" cy="53" rx="2.2" ry="3" fill="#d9788c"/><ellipse cx="33.5" cy="53" rx="2.2" ry="3" fill="#d9788c"/>
  ${eyes(21, 35, 37, 3.6)}
  ${cheek(15, 44, 2.8)}${cheek(41, 44, 2.8)}
  ${shine(20, 28, 4, 2.4, -30, .6)}`;

ART['maçã'] = () => `
  ${shadow(50, 91, 28)}
  <path d="M50 30 Q64 20 78 30 Q90 42 84 62 Q78 84 62 88 Q56 89 50 86 Q44 89 38 88 Q22 84 16 62 Q10 42 22 30 Q36 20 50 30Z" fill="#ff4f5e"/>
  <path d="M84 62 Q78 84 62 88 Q56 89 50 86 Q58 84 64 76 Q74 62 72 42 Q82 48 84 62Z" fill="#e23649"/>
  ${shine(30, 44, 6, 11, 20, .5)}
  <path d="M50 30 Q49 20 54 12" stroke="#7a4a2a" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M55 18 Q66 8 78 14 Q70 26 55 20Z" fill="#5cc765"/>
  <path d="M57 19 Q66 15 74 15" stroke="#3fa64a" stroke-width="1.6" stroke-linecap="round" fill="none"/>`;

// Animals and vehicles face left; the game flips them when they go right.
ART['carro'] = () => `
  ${shadow(50, 91, 40)}<g transform="matrix(-1 0 0 1 100 0)">
  <path d="M10 70 Q10 56 22 54 L32 52 L40 36 Q42 32 47 32 H66 Q71 32 74 36 L84 52 Q92 54 92 64 V72 Q92 78 86 78 H16 Q10 78 10 72Z" fill="#ff5a5f"/>
  <path d="M10 68 H92 V72 Q92 78 86 78 H16 Q10 78 10 72Z" fill="#e23649"/>
  <path d="M44 38 Q45 36 48 36 H56 V52 H38Z" fill="#bfe8ff"/>
  <path d="M60 36 H66 Q69 36 70.5 38 L79 52 H60Z" fill="#bfe8ff"/>
  <path d="M44 38 Q45 36 48 36 H50 L44 52 H38Z" fill="#fff" opacity=".55"/>
  <rect x="56" y="36" width="4" height="17" fill="#ff5a5f"/>
  <rect x="60" y="57" width="8" height="2.6" rx="1.3" fill="#e23649"/>
  <ellipse cx="88" cy="60" rx="3.4" ry="3" fill="#ffe066"/>
  <rect x="10" y="58" width="5" height="5" rx="2" fill="#ffb347"/>
  ${shine(24, 58, 8, 2.6, -8, .45)}
  <circle cx="28" cy="78" r="11" fill="#3b3355"/><circle cx="28" cy="78" r="5" fill="#c9c3d9"/><circle cx="28" cy="78" r="2" fill="#3b3355"/>
  <circle cx="74" cy="78" r="11" fill="#3b3355"/><circle cx="74" cy="78" r="5" fill="#c9c3d9"/><circle cx="74" cy="78" r="2" fill="#3b3355"/></g>`;

ART['mãe'] = () => `
  ${shadow(50, 92, 30)}
  <path d="M24 30 Q24 8 50 8 Q76 8 76 30 V66 Q76 72 70 72 H30 Q24 72 24 66Z" fill="#7a4428"/>
  <path d="M22 92 Q22 70 38 66 H62 Q78 70 78 92Z" fill="#ff7a8a"/>
  <path d="M62 66 Q78 70 78 92 H64 Q66 78 60 70Z" fill="#e8596b"/>
  <path d="M42 64 H58 L56 72 Q50 76 44 72Z" fill="#e5a57e"/>
  <path d="M40 66 Q50 76 60 66 L62 68 Q50 80 38 68Z" fill="#fff" opacity=".9"/>
  <ellipse cx="50" cy="40" rx="22" ry="24" fill="#f0bf98"/>
  <ellipse cx="27.5" cy="42" rx="4" ry="5.5" fill="#e5a57e"/><ellipse cx="72.5" cy="42" rx="4" ry="5.5" fill="#e5a57e"/>
  <path d="M27 36 Q26 14 50 14 Q74 14 73 36 Q64 34 58 24 Q48 34 27 36Z" fill="#7a4428"/>
  <path d="M40 18 Q48 15 56 18" stroke="#9a5a37" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  ${eyes(41, 59, 42, 3.6)}
  ${cheek(35, 50, 3.6)}${cheek(65, 50, 3.6)}
  ${smile(50, 52, 5.5, 2.2)}
  <circle cx="27" cy="50" r="2.2" fill="#ffd166"/><circle cx="73" cy="50" r="2.2" fill="#ffd166"/>`;

ART['árvore'] = () => `
  ${shadow(50, 91, 26)}
  <path d="M43 90 L45 58 H55 L57 90Z" fill="#9a6337"/>
  <path d="M55 58 L57 90 H51 L51 58Z" fill="#7e4f2a"/>
  <path d="M45 72 Q38 66 34 60" stroke="#9a6337" stroke-width="4" stroke-linecap="round" fill="none"/>
  <circle cx="34" cy="46" r="18" fill="#4fbf5e"/>
  <circle cx="66" cy="46" r="18" fill="#3fa94f"/>
  <circle cx="50" cy="30" r="22" fill="#5cc96b"/>
  <circle cx="50" cy="52" r="16" fill="#47b356"/>
  ${shine(42, 22, 8, 5, -30, .3)}
  <circle cx="30" cy="40" r="3" fill="#8be08f"/><circle cx="62" cy="26" r="2.6" fill="#8be08f"/><circle cx="70" cy="48" r="2.4" fill="#2f9443"/>`;

ART['sol'] = () => `
  <g fill="#ffc93c">${Array.from({ length: 10 }, (_, i) => `<path d="M50 4 L55 16 H45Z" transform="rotate(${i * 36} 50 50)"/>`).join('')}</g>
  <circle cx="50" cy="50" r="30" fill="#ffd84d"/>
  <path d="M80 50 A30 30 0 0 1 32 74 Q62 70 74 34 Q80 42 80 50Z" fill="#ffc21a"/>
  ${shine(40, 36, 8, 5, -30, .45)}
  ${eyes(41, 59, 48, 3.4)}${cheek(34, 56, 3.4)}${cheek(66, 56, 3.4)}${smile(50, 57, 6, 2.2)}`;

ART['nuvem'] = () => `
  <path d="M20 70 Q6 70 6 58 Q6 46 20 46 Q20 30 36 28 Q46 14 62 22 Q78 20 82 36 Q96 38 96 54 Q96 70 80 70Z" fill="#fff"/>
  <path d="M6 58 Q6 70 20 70 H80 Q96 70 96 54 Q92 62 80 62 H20 Q10 62 6 58Z" fill="#dfeefe"/>`;
