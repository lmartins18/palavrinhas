// Palavrinhas illustrations: the buttons' icons, and the little things that fly out (sparkles, hearts…).

const STAR = (cx, cy, r, k = .5) => Array.from({ length: 10 }, (_, i) => {
  const a = Math.PI / 5 * i - Math.PI / 2, d = i % 2 ? r * k : r;
  return `${(cx + Math.cos(a) * d).toFixed(1)},${(cy + Math.sin(a) * d).toFixed(1)}`;
}).join(' ');

ART['ui-casa'] = () => `
  <path d="M50 12 L90 46 Q93 49 89 52 H82 V84 Q82 90 76 90 H24 Q18 90 18 84 V52 H11 Q7 49 10 46Z" fill="#ff8a3d"/>
  <path d="M50 12 L90 46 Q93 49 89 52 H82 V84 Q82 90 76 90 H62 Q70 70 70 40Z" fill="#f06d1f"/>
  <path d="M40 90 V66 Q40 58 50 58 Q60 58 60 66 V90Z" fill="#fff3e2"/>
  ${shine(32, 44, 7, 4, -40, .4)}`;

ART['ui-palavras'] = () => `
  <rect x="14" y="22" width="52" height="64" rx="9" transform="rotate(-10 40 54)" fill="#5bb8ff"/>
  <rect x="34" y="14" width="52" height="64" rx="9" transform="rotate(8 60 46)" fill="#ffd23f"/>
  <rect x="34" y="14" width="52" height="64" rx="9" transform="rotate(8 60 46)" fill="#f2b705" clip-path="inset(70% 0 0 0)"/>
  <circle cx="60" cy="40" r="12" fill="#ff4f5e"/><path d="M60 28 Q60 22 65 19" stroke="#7a4a2a" stroke-width="3" stroke-linecap="round" fill="none"/>
  <rect x="46" y="60" width="26" height="5" rx="2.5" transform="rotate(8 59 62)" fill="#fff" opacity=".85"/>`;

ART['ui-caderneta'] = () => `
  <rect x="16" y="12" width="68" height="78" rx="10" fill="#a368f5"/>
  <rect x="16" y="12" width="14" height="78" rx="7" fill="#8749e0"/>
  <polygon points="${STAR(57, 50, 22, .48)}" fill="#ffd23f"/>
  <polygon points="${STAR(57, 50, 22, .48)}" fill="#f2b705" clip-path="inset(55% 0 0 0)"/>
  ${shine(49, 44, 4, 2.5, -30, .6)}`;

ART['ui-brincar'] = () => `
  <circle cx="50" cy="52" r="36" fill="#ff5a5f"/>
  <path d="M50 16 A36 36 0 0 1 86 52 H50Z" fill="#ffd23f"/><path d="M50 88 A36 36 0 0 1 14 52 H50Z" fill="#5bb8ff"/>
  <path d="M86 52 A36 36 0 0 1 50 88 Q74 76 80 56Z" fill="#000" opacity=".1"/>
  ${shine(36, 34, 8, 5, -40, .45)}`;

ART['ui-engrenagem'] = () => `
  <g fill="#8b86a8">${Array.from({ length: 8 }, (_, i) => `<rect x="43" y="8" width="14" height="20" rx="4" transform="rotate(${i * 45} 50 50)"/>`).join('')}</g>
  <circle cx="50" cy="50" r="30" fill="#8b86a8"/><circle cx="50" cy="50" r="12" fill="#fff"/>
  <path d="M80 50 A30 30 0 0 1 30 72 Q58 70 72 36 Q80 42 80 50Z" fill="#74708f"/>`;

ART['ui-musica'] = () => `
  <path d="M38 24 L80 14 V66" stroke="#a368f5" stroke-width="8" stroke-linejoin="round" fill="none"/>
  <path d="M38 24 V74" stroke="#a368f5" stroke-width="8" fill="none"/>
  <rect x="38" y="14" width="42" height="14" transform="skewY(-13)" transform-origin="38 24" fill="#a368f5"/>
  <ellipse cx="28" cy="76" rx="13" ry="10" transform="rotate(-20 28 76)" fill="#a368f5"/>
  <ellipse cx="70" cy="68" rx="13" ry="10" transform="rotate(-20 70 68)" fill="#8749e0"/>`;

ART['ui-sem-musica'] = () => `${ART['ui-musica']()}
  <path d="M14 14 L86 86" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
  <path d="M14 14 L86 86" stroke="#ff4f5e" stroke-width="9" stroke-linecap="round"/>`;

ART['ui-estrela'] = () => `
  <polygon points="${STAR(50, 53, 44, .5)}" fill="#ffd23f" stroke="#ffd23f" stroke-width="8" stroke-linejoin="round"/>
  <polygon points="${STAR(50, 53, 44, .5)}" fill="#f2b705" clip-path="inset(58% 0 0 0)" stroke="#f2b705" stroke-width="8" stroke-linejoin="round"/>
  ${shine(40, 42, 6, 3.5, -30, .6)}`;

ART['ui-cadeado'] = () => `
  <path d="M30 46 V34 Q30 14 50 14 Q70 14 70 34 V46" stroke="#a7a1bd" stroke-width="10" fill="none"/>
  <rect x="18" y="42" width="64" height="48" rx="12" fill="#ffc93c"/>
  <rect x="18" y="70" width="64" height="20" rx="10" fill="#f2b705"/>
  <circle cx="50" cy="62" r="7" fill="#9a6a12"/><rect x="47" y="64" width="6" height="12" rx="3" fill="#9a6a12"/>`;

ART['ui-ouvido'] = () => `
  <path d="M30 40 Q30 12 56 12 Q82 12 82 40 Q82 54 70 62 Q62 68 62 78 Q62 90 50 90 Q38 90 36 80" fill="#f0bf98"/>
  <path d="M82 40 Q82 54 70 62 Q62 68 62 78 Q62 90 50 90 Q58 84 56 74 Q56 62 66 56 Q76 48 76 38Z" fill="#e5a57e"/>
  <path d="M44 42 Q44 26 57 26 Q70 26 70 40 Q70 48 62 52" stroke="#d48d68" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M18 30 Q10 44 18 58 M8 22 Q-2 44 8 66" stroke="#5bb8ff" stroke-width="5" stroke-linecap="round" fill="none"/>`;

// Things that fly out of taps, right answers and parties.
ART['fx-brilho'] = () => `<path d="M50 6 Q54 46 94 50 Q54 54 50 94 Q46 54 6 50 Q46 46 50 6Z" fill="#ffd23f"/>
  <path d="M50 26 Q52 48 74 50 Q52 52 50 74 Q48 52 26 50 Q48 48 50 26Z" fill="#fff6c2"/>`;
ART['fx-estrela'] = () => `<polygon points="${STAR(50, 53, 42, .5)}" fill="#ffc93c" stroke="#ffc93c" stroke-width="6" stroke-linejoin="round"/>`;
ART['fx-coração'] = () => `<path d="M50 88 Q10 62 10 36 Q10 14 30 14 Q44 14 50 28 Q56 14 70 14 Q90 14 90 36 Q90 62 50 88Z" fill="#ff5c8a"/>
  ${shine(30, 32, 7, 4, -40, .5)}`;
ART['fx-nota'] = () => `<path d="M42 70 V18 L78 12 V28 L50 33" stroke="#a368f5" stroke-width="8" stroke-linejoin="round" fill="none"/>
  <ellipse cx="32" cy="72" rx="14" ry="11" transform="rotate(-20 32 72)" fill="#a368f5"/>`;
// The library: a shelf of books, a music note and a star.
ART['ui-biblioteca'] = () => `
  <rect x="12" y="84" width="76" height="7" rx="3" fill="#b07a4a"/>
  <rect x="16" y="30" width="15" height="54" rx="4" fill="#ff5a5f"/><rect x="16" y="40" width="15" height="4" fill="#fff" opacity=".6"/>
  <rect x="33" y="22" width="15" height="62" rx="4" fill="#4aa8ff"/><rect x="33" y="32" width="15" height="4" fill="#fff" opacity=".6"/>
  <rect x="50" y="36" width="14" height="48" rx="4" transform="rotate(-10 57 84)" fill="#34c759"/>
  <path d="M74 20 V58" stroke="#a368f5" stroke-width="6" stroke-linecap="round"/><path d="M74 20 L88 16 V28 L74 32" fill="#a368f5"/>
  <ellipse cx="68" cy="60" rx="8" ry="6.5" transform="rotate(-20 68 60)" fill="#a368f5"/>`;
ART['fx-z'] = () => `<path d="M26 22 H74 L30 78 H76" stroke="#7b6cf0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
ART['fx-bolha'] = () => `<circle cx="50" cy="50" r="40" fill="#bfe8ff" opacity=".55"/><circle cx="50" cy="50" r="40" fill="none" stroke="#8fd3ff" stroke-width="4"/>
  ${shine(36, 34, 10, 6, -40, .8)}`;
ART['fx-gota'] = () => `<path d="M50 8 Q78 48 78 64 Q78 90 50 90 Q22 90 22 64 Q22 48 50 8Z" fill="#59b8ff"/>${shine(38, 60, 5, 9, 10, .5)}`;
ART['fx-lama'] = () => `<ellipse cx="50" cy="55" rx="38" ry="30" fill="#8a5a33"/><ellipse cx="40" cy="45" rx="10" ry="6" fill="#a8744a"/>`;
ART['fx-fumo'] = () => `<circle cx="38" cy="58" r="24" fill="#e7e3f0"/><circle cx="62" cy="50" r="26" fill="#f2eff8"/><circle cx="50" cy="34" r="18" fill="#fff"/>`;
ART['fx-confete'] = () => `<rect x="34" y="20" width="32" height="60" rx="8" transform="rotate(30 50 50)" fill="#5bb8ff"/>`;
