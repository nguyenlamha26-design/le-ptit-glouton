// Films animés des escales : paysage en SVG (parallaxe), particules sur canvas,
// produits qui défilent, narration et mascotte. Une vraie vidéo peut remplacer le décor
// en ajoutant `video: 'videos/pays.mp4'` à l’escale dans data.js.

import { svgGlou } from './mascotte.js';
import { son, voix } from './audio.js';

/* ------------------------------------------------------------------ */
/* Décors (viewBox 1600 × 900, horizon vers y = 760)                    */
/* ------------------------------------------------------------------ */
const arbreRond = (x, y, r, c, tronc) => `<rect x="${x - 6}" y="${y}" width="12" height="${r * 1.3}" fill="${tronc}"/><circle cx="${x}" cy="${y - r * .2}" r="${r}" fill="${c}"/><circle cx="${x - r * .6}" cy="${y + r * .2}" r="${r * .7}" fill="${c}"/><circle cx="${x + r * .6}" cy="${y + r * .15}" r="${r * .72}" fill="${c}"/>`;
const toit = (cx, y, w, h, c) => `<path d="M${cx - w / 2 - 20} ${y + h} Q${cx - w / 2} ${y + h * .4} ${cx} ${y} Q${cx + w / 2} ${y + h * .4} ${cx + w / 2 + 20} ${y + h} Z" fill="${c}"/>`;

const DECORS = {
  ciel: () => '',
  soleil: P => `<g class="d-pulse"><circle cx="1180" cy="430" r="150" fill="${P.accent}" opacity=".25"/><circle cx="1180" cy="430" r="105" fill="${P.accent}" opacity=".9"/></g>`,
  lune: P => `<g class="d-pulse"><circle cx="1250" cy="230" r="120" fill="#fff4d6" opacity=".15"/><circle cx="1250" cy="230" r="80" fill="#fff4d6"/><circle cx="1225" cy="210" r="12" fill="#efe0b8"/><circle cx="1275" cy="255" r="9" fill="#efe0b8"/></g>`,
  nuages: () => `<g class="d-derive" fill="#fff" opacity=".18"><ellipse cx="300" cy="200" rx="140" ry="34"/><ellipse cx="380" cy="180" rx="90" ry="40"/><ellipse cx="1100" cy="140" rx="160" ry="30"/><ellipse cx="1180" cy="120" rx="80" ry="34"/></g>`,
  montagnes: P => `<path d="M0 760 L170 470 L320 640 L520 360 L760 660 L960 420 L1180 640 L1380 440 L1600 640 V900 H0Z" fill="${P.loin}"/><path d="M470 430 L520 360 L575 440 L545 425 L520 445 L495 425Z M910 490 L960 420 L1010 490 L985 478 L960 495 L935 478Z" fill="#fefaf4" opacity=".85"/>`,
  collines: P => `<path d="M0 770 Q220 640 440 720 T880 700 T1320 690 T1600 700 V900 H0Z" fill="${P.milieu}"/>`,
  eau: P => `<rect x="0" y="740" width="1600" height="160" fill="${P.eau}"/><g class="d-scintille" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"><path d="M120 790 h80 M420 820 h120 M760 780 h90 M1040 830 h140 M1340 795 h90 M260 860 h100 M900 870 h120"/></g>`,
  fleuve: (P) => DECORS.eau(P),
  erables: P => [[160, 640, 70], [330, 670, 55], [1450, 650, 75]].map(([x, y, r], i) => arbreRond(x, y, r, ['#d9481f', '#e8843a', '#c0392b'][i], P.proche)).join(''),
  cabane: P => `<g><rect x="520" y="640" width="200" height="120" fill="${P.proche}"/>${toit(620, 560, 200, 80, '#7B3F1E')}<rect x="600" y="690" width="40" height="70" fill="#F5C97A"/><rect x="660" y="540" width="26" height="50" fill="${P.proche}"/></g><g class="d-fumee" fill="#fff" opacity=".35"><circle cx="673" cy="520" r="16"/><circle cx="690" cy="490" r="20"/><circle cx="676" cy="455" r="24"/></g>`,
  phare: () => `<g><path d="M1240 760 L1262 470 L1318 470 L1340 760Z" fill="#fefaf4"/><path d="M1252 640 L1328 640 L1333 700 L1247 700Z M1258 540 L1322 540 L1325 590 L1255 590Z" fill="#d9481f"/><rect x="1252" y="440" width="76" height="34" fill="#4a2411"/><rect x="1262" y="410" width="56" height="32" fill="#F5C97A" class="d-clignote"/><path d="M1290 395 L1250 412 h80Z" fill="#d9481f"/></g><path class="d-faisceau" d="M1290 426 L1600 360 L1600 500Z" fill="#fff4c2" opacity=".25"/>`,
  tourSeoul: P => `<path d="M1000 760 Q1150 600 1300 760Z" fill="${P.milieu}"/><rect x="1142" y="420" width="16" height="230" fill="${P.proche}"/><ellipse cx="1150" cy="430" rx="40" ry="18" fill="${P.proche}"/><rect x="1146" y="330" width="8" height="90" fill="${P.proche}"/><circle cx="1150" cy="430" r="5" fill="${P.accent}" class="d-clignote"/>`,
  hanok: P => `<g><rect x="260" y="680" width="300" height="80" fill="${P.proche}"/>${toit(410, 610, 340, 80, P.proche)}<rect x="300" y="700" width="40" height="60" fill="${P.accent}" opacity=".7"/><rect x="480" y="700" width="40" height="60" fill="${P.accent}" opacity=".7"/></g>`,
  fuji: P => `<path d="M480 760 L760 360 Q800 330 840 360 L1120 760Z" fill="${P.loin}"/><path d="M705 440 L760 360 Q800 330 840 360 L895 440 L862 425 L830 455 L800 425 L770 455 L738 425Z" fill="#fefaf4"/>`,
  torii: () => `<g fill="#d9332b"><rect x="1160" y="520" width="26" height="240"/><rect x="1334" y="520" width="26" height="240"/><path d="M1100 498 Q1260 470 1420 498 L1414 522 L1106 522Z"/><rect x="1128" y="560" width="264" height="18"/></g>`,
  cerisier: P => `<path d="M260 760 Q250 620 300 560 M290 600 Q350 560 380 520" stroke="${P.proche}" stroke-width="22" fill="none" stroke-linecap="round"/><g fill="#ffb7c5">${[[300, 520, 70], [390, 500, 60], [220, 560, 55], [350, 580, 50]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
  muraille: P => `<path d="M0 720 Q300 600 600 680 T1200 640 T1600 680 V900 H0Z" fill="${P.milieu}"/><path d="M0 705 Q300 585 600 665 T1200 625 T1600 665" stroke="${P.proche}" stroke-width="30" fill="none" stroke-dasharray="26 10"/>`,
  pagode: P => `<g fill="${P.proche}">${[0, 1, 2, 3, 4].map(i => `<rect x="${1180 - (70 - i * 10)}" y="${700 - i * 70}" width="${140 - i * 20}" height="60"/>` + toit(1180, 670 - i * 70, 170 - i * 24, 34, P.proche)).join('')}<rect x="1176" y="290" width="8" height="50"/></g><circle cx="1180" cy="735" r="9" fill="${P.accent}" class="d-clignote"/>`,
  tour101: P => `<g fill="${P.proche}">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${1140 - 4} ${730 - i * 52} L${1220 + 4} ${730 - i * 52} L1212 ${780 - i * 52} L1148 ${780 - i * 52}Z"/>`).join('')}<rect x="1170" y="280" width="20" height="80"/><rect x="1177" y="210" width="6" height="80"/></g><g fill="${P.accent}" class="d-clignote">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="1150" y="${750 - i * 52}" width="60" height="4"/>`).join('')}</g>`,
  karsts: P => `<g fill="${P.loin}"><path d="M120 760 Q110 520 200 480 Q290 520 270 760Z"/><path d="M380 760 Q360 420 470 380 Q560 440 540 760Z"/><path d="M1050 760 Q1030 470 1130 430 Q1230 480 1210 760Z"/><path d="M1330 760 Q1320 560 1400 520 Q1480 560 1470 760Z"/></g>`,
  jonque: () => `<g class="d-flotte"><path d="M640 770 Q760 820 900 770 L880 745 L660 745Z" fill="#4a2411"/><path d="M700 745 L700 560 Q760 600 770 745Z M790 745 L790 520 Q870 580 860 745Z" fill="#d9481f"/><path d="M700 600 h55 M700 650 h62 M790 580 h60 M790 640 h66 M790 700 h68" stroke="#7B3F1E" stroke-width="3"/></g>`,
  lotus: () => `<g class="d-flotte">${[[300, 800], [1250, 820], [480, 850]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 8}" rx="50" ry="10" fill="#3FB58E"/><path d="M${x} ${y} q-26 -6 -30 -34 q22 4 30 24 q8 -20 30 -24 q-4 28 -30 34z M${x} ${y - 2} q-10 -20 0 -44 q10 24 0 44z" fill="#ffb7c5"/>`).join('')}</g>`,
  stupa: P => `<g fill="${P.proche}"><rect x="1060" y="640" width="340" height="120"/>${[[1120, 500], [1230, 400], [1340, 500]].map(([x, y]) => `<path d="M${x - 45} 640 L${x - 30} ${y + 120} L${x - 12} ${y + 40} L${x} ${y} L${x + 12} ${y + 40} L${x + 30} ${y + 120} L${x + 45} 640Z"/>`).join('')}</g><g fill="${P.accent}" class="d-clignote"><circle cx="1120" cy="500" r="5"/><circle cx="1230" cy="400" r="6"/><circle cx="1340" cy="500" r="5"/></g>`,
  palmiers: P => [[220, 1], [420, .8]].map(([x, s]) => `<g transform="translate(${x} 760) scale(${s})"><path d="M0 0 Q10 -150 -10 -300" stroke="${P.proche}" stroke-width="18" fill="none"/><g class="d-balance" fill="${P.proche}"><path d="M-10 -300 q-90 -10 -140 50 q70 -30 140 -50z M-10 -300 q90 -20 140 40 q-70 -26 -140 -40z M-10 -300 q-40 -70 -110 -80 q60 40 110 80z M-10 -300 q50 -70 120 -70 q-70 30 -120 70z"/></g></g>`).join(''),
  eiffel: P => `<g fill="${P.proche}"><path d="M1130 760 L1210 520 L1236 330 L1244 330 L1270 520 L1350 760 L1300 760 Q1240 650 1180 760Z"/><rect x="1196" y="515" width="88" height="14"/><rect x="1220" y="410" width="40" height="10"/><rect x="1238" y="260" width="4" height="80"/></g><g fill="${P.accent}" class="d-clignote"><circle cx="1240" cy="300" r="6"/></g>`,
  sapins: P => [[140, 1], [260, .8], [1420, 1.1], [1530, .8]].map(([x, s]) => `<path d="M${x} ${760 - 220 * s} L${x + 70 * s} 760 L${x - 70 * s} 760Z" fill="${P.proche}"/>`).join(''),
  chateau: P => `<g fill="${P.proche}"><rect x="1020" y="560" width="300" height="200"/><rect x="980" y="480" width="70" height="280"/><rect x="1290" y="470" width="70" height="290"/><rect x="1130" y="420" width="80" height="140"/><path d="M972 485 L1015 390 L1058 485Z M1282 475 L1325 370 L1368 475Z M1122 425 L1170 310 L1218 425Z"/></g><g fill="${P.accent}" class="d-clignote"><rect x="1160" y="470" width="20" height="30" rx="10"/><rect x="1005" y="560" width="18" height="26" rx="9"/><rect x="1316" y="550" width="18" height="26" rx="9"/></g>`,
  bigben: P => `<g fill="${P.proche}"><rect x="1150" y="420" width="110" height="340"/><path d="M1140 420 L1205 280 L1270 420Z"/><rect x="1201" y="230" width="8" height="60"/><rect x="300" y="620" width="520" height="140"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${320 + i * 85}" y="590" width="20" height="40"/>`).join('')}</g><circle cx="1205" cy="480" r="36" fill="#fff4d6"/><g class="d-aiguille" stroke="#4a2411" stroke-width="5" stroke-linecap="round"><path d="M1205 480 L1205 456 M1205 480 L1222 488"/></g>`,
  tulipes: () => `<g>${Array.from({ length: 34 }, (_, i) => { const x = 30 + i * 46, c = ['#F0607E', '#E8843A', '#F5C97A', '#B57BFF', '#d9332b'][i % 5]; return `<g class="d-balance" style="animation-delay:${-i * .2}s"><path d="M${x} 860 L${x} 800" stroke="#3FB58E" stroke-width="5"/><path d="M${x - 12} 805 q0 -26 12 -30 q12 4 12 30 q-12 8 -24 0z" fill="${c}"/></g>`; }).join('')}</g>`,
  moulin: P => `<g fill="${P.proche}"><path d="M1170 760 L1195 470 L1265 470 L1290 760Z"/><path d="M1180 480 L1230 410 L1280 480Z"/><rect x="1215" y="680" width="30" height="80" fill="#F5C97A"/></g><g class="d-tourne"><g fill="${P.proche}" stroke="${P.proche}">${[0, 90, 180, 270].map(a => `<g transform="rotate(${a} 1230 470)"><rect x="1225" y="290" width="10" height="180"/><rect x="1236" y="300" width="42" height="150" fill="#fefaf4" opacity=".85"/></g>`).join('')}<circle cx="1230" cy="470" r="14"/></g></g>`,
  cypres: P => [[160, 1], [240, .8], [1440, 1.1]].map(([x, s]) => `<ellipse cx="${x}" cy="${760 - 140 * s}" rx="${28 * s}" ry="${150 * s}" fill="${P.proche}"/>`).join(''),
  colisee: P => `<g><path d="M820 760 L840 470 Q1100 420 1360 470 L1380 760Z" fill="${P.proche}"/>${[0, 1, 2].map(r => Array.from({ length: 9 }, (_, i) => `<path d="M${870 + i * 52} ${740 - r * 90} v-40 a16 16 0 0 1 32 0 v40z" fill="${P.accent}" opacity="${.35 + r * .15}"/>`).join('')).join('')}</g>`,
  pyramide: P => `<g fill="${P.proche}">${[0, 1, 2, 3, 4].map(i => `<rect x="${1000 + i * 40}" y="${700 - i * 60}" width="${440 - i * 80}" height="62"/>`).join('')}<rect x="1180" y="400" width="80" height="60"/><rect x="1205" y="460" width="30" height="300" fill="${P.accent}" opacity=".35"/></g>`,
  cactus: P => [[220, 1], [420, .75]].map(([x, s]) => `<g transform="translate(${x} 760) scale(${s})" fill="${P.proche}"><rect x="-20" y="-260" width="40" height="260" rx="20"/><path d="M-20 -120 h-40 a14 14 0 0 1 -14 -14 v-70 a14 14 0 0 1 28 0 v56 h26z M20 -160 h40 a14 14 0 0 0 14 -14 v-50 a14 14 0 0 0 -28 0 v36 h-26z"/></g>`).join('') + `<path d="M0 120 Q400 200 800 120 T1600 120" stroke="#fefaf4" stroke-width="2" fill="none" opacity=".5"/><g class="d-balance">${Array.from({ length: 16 }, (_, i) => `<path d="M${50 + i * 100} ${130 + Math.sin(i) * 20} h60 l-8 50 h-44z" fill="${['#F0607E', '#3FB58E', '#F5C97A', '#6E9BE8', '#B57BFF'][i % 5]}" opacity=".85"/>`).join('')}</g>`,
  baobab: P => `<g fill="${P.proche}"><path d="M1120 760 Q1140 600 1130 470 L1250 470 Q1240 600 1270 760Z"/><path d="M1130 480 Q1060 420 1020 430 M1150 470 Q1120 380 1090 360 M1190 470 Q1190 380 1210 340 M1230 470 Q1280 400 1330 390 M1245 480 Q1310 460 1360 470" stroke="${P.proche}" stroke-width="22" stroke-linecap="round" fill="none"/>${[[1020, 420], [1090, 350], [1210, 330], [1330, 380], [1360, 460]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="44" ry="22"/>`).join('')}</g>`,
  montagneTable: P => `<path d="M100 760 L320 470 L1100 450 L1340 760Z" fill="${P.loin}"/><path d="M320 470 L1100 450 L1090 470 L330 488Z" fill="#fff" opacity=".2"/>`,
  acacia: P => `<g fill="${P.proche}"><path d="M300 760 Q310 650 290 580 M300 640 Q340 600 380 580" stroke="${P.proche}" stroke-width="16" fill="none"/><ellipse cx="320" cy="570" rx="140" ry="30"/><ellipse cx="380" cy="560" rx="70" ry="20"/></g>`,
  mosquee: P => `<g fill="${P.proche}"><rect x="1020" y="620" width="400" height="140"/><path d="M1080 620 Q1080 480 1220 470 Q1360 480 1360 620Z"/><rect x="1215" y="420" width="10" height="60"/><circle cx="1220" cy="415" r="8"/>${[960, 1460].map(x => `<rect x="${x}" y="420" width="26" height="340"/><path d="M${x - 4} 425 L${x + 13} 340 L${x + 30} 425Z"/>`).join('')}</g><g fill="${P.accent}" class="d-clignote">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${1050 + i * 60}" y="680" width="22" height="34" rx="11"/>`).join('')}</g>`,
  cedre: P => `<g fill="${P.proche}"><rect x="1215" y="600" width="30" height="160"/>${[0, 1, 2, 3].map(i => `<ellipse cx="1230" cy="${620 - i * 70}" rx="${200 - i * 40}" ry="34"/>`).join('')}</g>`,
  planetes: () => `<g class="d-flotte"><circle cx="300" cy="300" r="90" fill="#F0607E"/><ellipse cx="300" cy="300" rx="150" ry="26" fill="none" stroke="#F5C97A" stroke-width="10" transform="rotate(-18 300 300)"/></g><g class="d-flotte" style="animation-delay:-2s"><circle cx="1300" cy="600" r="130" fill="#6E9BE8"/><circle cx="1260" cy="560" r="26" fill="#5a86d0"/><circle cx="1350" cy="650" r="18" fill="#5a86d0"/></g><circle cx="1050" cy="220" r="40" fill="#3FB58E" class="d-pulse"/>`,
};

function palette(sc) {
  return { loin: sc.loin || 'rgba(74,36,60,.75)', milieu: sc.milieu || '#3a1d3f', proche: sc.proche || '#1d0d22', accent: sc.accent || '#F5C97A', eau: sc.eau || '#24345e' };
}

export function svgDecor(sc) {
  const P = palette(sc);
  const couches = sc.decor.map(n => (DECORS[n] ? DECORS[n](P) : '')).join('');
  return `<svg class="decor-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="ciel-${sc.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sc.ciel[0]}"/><stop offset="1" stop-color="${sc.ciel[1]}"/></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#ciel-${sc.id})"/>
    ${DECORS.nuages()}
    ${couches}
    <rect x="0" y="${sc.decor.includes('eau') || sc.decor.includes('fleuve') ? 880 : 755}" width="1600" height="150" fill="${P.proche}"/>
  </svg>`;
}

/* ------------------------------------------------------------------ */
/* Particules                                                           */
/* ------------------------------------------------------------------ */
const rnd = (a, b) => a + Math.random() * (b - a);
export class Particules {
  constructor(canvas, type, emojis = [], densite = 1) {
    this.c = canvas; this.x = canvas.getContext('2d'); this.type = type; this.emojis = emojis; this.densite = densite;
    this.p = []; this.e = []; this.pause = false; this.vivant = true; this.tEmoji = 0;
    this.dernier = performance.now();
    const boucle = now => {
      if (!this.vivant || !this.c.isConnected) return;
      const dt = Math.min(.05, (now - this.dernier) / 1000); this.dernier = now;
      if (!this.pause) this.etape(dt);
      requestAnimationFrame(boucle);
    };
    requestAnimationFrame(boucle);
  }
  stop() { this.vivant = false; }
  taille() {
    const r = this.c.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2);
    if (this.c.width !== Math.round(r.width * d)) { this.c.width = Math.round(r.width * d); this.c.height = Math.round(r.height * d); }
    return { w: this.c.width, h: this.c.height, s: this.c.width / 1200 };
  }
  creer(w, h, s, initial) {
    const t = this.type, y0 = initial ? rnd(0, h) : null;
    const base = { x: rnd(0, w), rot: rnd(0, 6.28), vr: rnd(-1.5, 1.5), ph: rnd(0, 6.28), t: 0 };
    switch (t) {
      case 'lanternes': case 'braises': case 'bulles': case 'sucre':
        return { ...base, y: y0 ?? h + 20, vy: -rnd(t === 'braises' ? 40 : 18, t === 'braises' ? 90 : 45) * s, r: rnd(t === 'lanternes' ? 9 : 2, t === 'lanternes' ? 16 : 5) * s };
      case 'etoiles':
        return { ...base, y: rnd(0, h * .8), vy: 0, r: rnd(1, 3) * s };
      default:
        return { ...base, y: y0 ?? -20, vy: rnd(t === 'pluie' ? 500 : 30, t === 'pluie' ? 700 : 80) * s, r: rnd(4, 9) * s, c: ['#F0607E', '#F5C97A', '#3FB58E', '#6E9BE8', '#B57BFF', '#E8843A'][Math.floor(rnd(0, 6))] };
    }
  }
  etape(dt) {
    const { w, h, s } = this.taille(), x = this.x, n = Math.round({ pluie: 140, neige: 120, etoiles: 110, sucre: 70, lanternes: 26 }[this.type] ?? 55) * this.densite;
    if (!this.p.length) for (let i = 0; i < n; i++) this.p.push(this.creer(w, h, s, true));
    x.clearRect(0, 0, w, h);
    for (let i = 0; i < this.p.length; i++) {
      const p = this.p[i]; p.t += dt;
      p.y += p.vy * dt; p.rot += p.vr * dt;
      if (this.type !== 'pluie' && this.type !== 'etoiles') p.x += Math.sin(p.t * 1.3 + p.ph) * 22 * s * dt;
      if (p.y > h + 30 || p.y < -40) { this.p[i] = this.creer(w, h, s, false); continue; }
      this.dessiner(p, s);
    }
    // émojis culturels qui montent en flottant
    if (this.emojis.length) {
      this.tEmoji -= dt;
      if (this.tEmoji <= 0) { this.tEmoji = rnd(.9, 1.8) / this.densite; this.e.push({ x: rnd(.08, .92) * w, y: h + 30 * s, vy: -rnd(50, 90) * s, ph: rnd(0, 6), t: 0, taille: rnd(26, 44) * s, em: this.emojis[Math.floor(rnd(0, this.emojis.length))] }); }
      x.textAlign = 'center'; x.textBaseline = 'middle';
      this.e = this.e.filter(e => {
        e.t += dt; e.y += e.vy * dt; e.x += Math.sin(e.t * 2 + e.ph) * 30 * s * dt;
        x.globalAlpha = Math.min(1, e.t * 2) * Math.max(0, Math.min(1, e.y / (h * .35)));
        x.font = `${e.taille}px "Segoe UI Emoji","Noto Color Emoji",sans-serif`;
        x.fillText(e.em, e.x, e.y);
        return e.y > -50;
      });
      x.globalAlpha = 1;
    }
  }
  dessiner(p, s) {
    const x = this.x;
    x.save(); x.translate(p.x, p.y); x.rotate(p.rot);
    switch (this.type) {
      case 'petales': x.fillStyle = '#ffc2d1'; x.beginPath(); x.ellipse(0, 0, p.r, p.r * .55, 0, 0, 7); x.fill(); break;
      case 'feuilles': x.fillStyle = ['#d9481f', '#e8843a', '#c0392b', '#F5C97A'][Math.floor(p.ph) % 4]; x.beginPath(); x.moveTo(0, -p.r * 1.4); x.quadraticCurveTo(p.r * 1.3, -p.r * .3, 0, p.r * 1.4); x.quadraticCurveTo(-p.r * 1.3, -p.r * .3, 0, -p.r * 1.4); x.fill(); break;
      case 'confettis': x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); break;
      case 'neige': x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.arc(0, 0, p.r * .45, 0, 7); x.fill(); break;
      case 'pluie': x.rotate(-p.rot + .2); x.strokeStyle = 'rgba(200,220,255,.45)'; x.lineWidth = 1.5 * s; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 18 * s); x.stroke(); break;
      case 'lanternes': {
        x.rotate(-p.rot + Math.sin(p.t + p.ph) * .15);
        const g = x.createRadialGradient(0, 0, 0, 0, 0, p.r * 3); g.addColorStop(0, 'rgba(255,170,80,.55)'); g.addColorStop(1, 'rgba(255,120,40,0)');
        x.fillStyle = g; x.beginPath(); x.arc(0, 0, p.r * 3, 0, 7); x.fill();
        x.fillStyle = '#ff8a3d'; x.beginPath(); x.roundRect(-p.r * .7, -p.r, p.r * 1.4, p.r * 2, p.r * .5); x.fill();
        x.fillStyle = '#ffd27a'; x.fillRect(-p.r * .7, -p.r * .15, p.r * 1.4, p.r * .3); break;
      }
      case 'braises': x.fillStyle = `rgba(255,${140 + Math.sin(p.t * 9) * 60},60,${.5 + Math.sin(p.t * 7 + p.ph) * .4})`; x.beginPath(); x.arc(0, 0, p.r * .6, 0, 7); x.fill(); break;
      case 'bulles': x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 1.5 * s; x.beginPath(); x.arc(0, 0, p.r * 1.5, 0, 7); x.stroke(); break;
      case 'etoiles': case 'sucre': {
        const a = .35 + Math.abs(Math.sin(p.t * 2 + p.ph)) * .65;
        x.fillStyle = this.type === 'sucre' ? `rgba(255,214,130,${a})` : `rgba(255,255,255,${a})`;
        x.beginPath(); const r = p.r * (this.type === 'sucre' ? 1.2 : 1);
        for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * .35 : r * 1.6, an = i * Math.PI / 4; x.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
        x.fill(); break;
      }
    }
    x.restore();
  }
}

/* ------------------------------------------------------------------ */
/* Carte postale animée (en tête du panneau)                            */
/* ------------------------------------------------------------------ */
export function monterScene(conteneur, e, { densite = 1, emojis = false } = {}) {
  const sc = { id: e.id, ...e.scene };
  conteneur.innerHTML = (e.video
    ? `<video class="decor-video" src="${e.video}" autoplay muted loop playsinline></video>`
    : svgDecor(sc)) + '<canvas class="decor-particules"></canvas>';
  return new Particules(conteneur.querySelector('canvas'), sc.particules, emojis ? sc.emojis || [] : [], densite);
}

/* ------------------------------------------------------------------ */
/* Film plein écran : 8 épisodes par pays                               */
/* ------------------------------------------------------------------ */
const echap = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const VITESSE = 32; // ms par lettre des sous-titres
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const doux = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const parle = txt => txt.length * VITESSE + 1900;

export const EPISODES_FILM = [
  { id: 'voyage', nom: 'Le voyage', icone: '✈️' },
  { id: 'histoire', nom: 'L’histoire', icone: '📖' },
  { id: 'tradition', nom: 'La tradition', icone: '🏮' },
  { id: 'saveurs', nom: 'Les saveurs', icone: '🍬' },
  { id: 'mot', nom: 'Le mot du pays', icone: '🗣️' },
  { id: 'saviez', nom: 'Le saviez-vous ?', icone: '💡' },
  { id: 'quiz', nom: 'Le quiz', icone: '❓' },
  { id: 'fin', nom: 'Le tampon', icone: '🎟️' },
];

// Coupe un long paragraphe en sous-titres d’une ou deux phrases.
function decouper(texte, max = 150) {
  const phrases = texte.match(/[^.!?…]+[.!?…]+[»”)]?\s*|[^.!?…]+$/g) || [texte];
  const out = []; let cur = '';
  for (const p of phrases) { if (cur && (cur + p).length > max) { out.push(cur.trim()); cur = ''; } cur += p; }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function distanceKm(a, b) {
  const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}
const projeter = (lat, lon) => [(lon + 180) / 360 * 4096, (90 - lat) / 180 * 2048];

function confettis(conteneur) {
  const cs = ['#F0607E', '#F5C97A', '#3FB58E', '#6E9BE8', '#B57BFF', '#E8843A'];
  for (let i = 0; i < 60; i++) {
    const s = document.createElement('i');
    s.className = 'confetti';
    s.style.cssText = `--x:${rnd(-48, 48)}vw;--y:${rnd(-60, -20)}vh;--r:${rnd(-720, 720)}deg;--d:${rnd(0, .25)}s;background:${cs[i % cs.length]}`;
    conteneur.appendChild(s);
    setTimeout(() => s.remove(), 2200);
  }
}

const OISEAUX = [0, 1, 2, 3, 4].map(i => `<svg viewBox="0 0 40 16" style="--i:${i}"><path d="M2 12 Q10 2 20 10 Q30 2 38 12" fill="none" stroke="#2b1530" stroke-width="2.6" stroke-linecap="round"/></svg>`).join('');

export function ouvrirFilm(e, { couleur, carte, maison, depart, enchainer = false, suivantNom, onFin, onPanier, onSuivant, onOuvert, onVu } = {}) {
  const el = document.createElement('div');
  el.className = 'film';
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', `Film : ${e.pays}`);
  el.style.setProperty('--c', couleur);
  const prods = e.produits.filter(p => p.img || p.emoji).slice(0, 6);
  const tr = e.tradition, mot = e.mot, quiz = e.quiz;
  const ordreQuiz = quiz ? quiz.choix.map((c, i) => ({ c, i })).sort(() => Math.random() - .5) : [];
  const lettres = [...e.pays].map((l, i) => `<span style="animation-delay:${.3 + i * .05}s">${l === ' ' ? '&nbsp;' : echap(l)}</span>`).join('');
  const date = new Date().toLocaleDateString('fr-CA', { day: 'numeric', month: 'long', year: 'numeric' });
  const insolite = e.lat == null;

  el.innerHTML = `
    <div class="film-scene"></div>
    <div class="film-ciel"></div>
    <div class="film-rayons"></div>
    <div class="film-oiseaux">${OISEAUX}</div>
    <div class="film-voile"></div>

    <section class="ep ep-voyage"><canvas class="ep-carte"></canvas>
      <div class="ep-compteur"><span class="km">0</span><small></small></div></section>

    <section class="ep ep-histoire"><div class="ep-carton"><div class="film-drapeau">${e.drapeau}</div><h2>${lettres}</h2><p>${echap(e.titre)}</p></div></section>

    ${tr ? `<section class="ep ep-tradition">
      <div class="parchemin"><span class="parchemin-sur">Tradition · ${echap(e.pays)}</span><h3>${echap(tr.titre)}</h3><span class="parchemin-orne">✦ ✦ ✦</span></div>
      <div class="accessoires">${tr.accessoires.map((a, i) => `<span style="--i:${i}">${a}</span>`).join('')}</div></section>` : ''}

    <section class="ep ep-saveurs"><div class="projecteur"></div><div class="vedette-zone"></div>
      ${e.astuce ? `<div class="ep-astuce"><span class="ep-astuce-icone">🧁</span><strong>Le conseil de Glou</strong><p>${echap(e.astuce)}</p></div>` : ''}</section>

    ${mot ? `<section class="ep ep-mot"><div class="mot-carte">
      <span class="mot-langue">🗣️ ${echap(mot.langue)}</span>
      <h3 class="mot-mot" lang="${mot.lang}">${mot.mot.split(' ').map((w, i) => `<span style="--i:${i}">${echap(w)}</span>`).join(' ')}</h3>
      <div class="mot-pron"><button class="mot-son" data-f="prononcer" aria-label="Écouter la prononciation">🔊</button><span>« ${echap(mot.prononciation)} »</span></div>
      <p class="mot-sens">${echap(mot.sens)}</p></div></section>` : ''}

    <section class="ep ep-saviez"><div class="film-saviez"><span class="saviez-ampoule">💡</span><strong>Le saviez-vous ?</strong><p></p></div></section>

    ${quiz ? `<section class="ep ep-quiz"><div class="quiz-carte">
      <span class="quiz-badge">❓ Le quiz de Glou · ${e.drapeau}</span>
      <h3>${echap(quiz.question)}</h3>
      <div class="quiz-choix">${ordreQuiz.map((o, k) => `<button class="quiz-btn" data-choix="${o.i}"><b>${'ABC'[k]}</b>${echap(o.c)}</button>`).join('')}</div>
      <p class="quiz-resultat" aria-live="polite"></p></div></section>` : ''}

    <section class="ep ep-fin">
      <div class="fin-tampon"><span class="fin-drapeau">${e.drapeau}</span><strong>${echap(e.pays)}</strong><small>Escale tamponnée · ${date}</small></div>
      <p class="film-fin-titre">Merci d’avoir voyagé avec Glou !</p>
      <p class="fin-compte" aria-live="polite"></p>
      <div class="film-fin-actions">
        ${enchainer ? '<button class="btn btn-fantome" data-f="rester">✋ Rester ici</button>' : ''}
        <button class="btn btn-or" data-f="lire">📖 Lire l’histoire</button>
        ${e.aVenir ? '' : '<button class="btn btn-or" data-f="panier">🎁 Offrir en panier</button>'}
        <button class="btn btn-fantome" data-f="suivant">✈️ ${suivantNom ? `Film suivant : ${echap(suivantNom)}` : 'Film suivant'}</button>
        <button class="btn btn-fantome" data-f="revoir">↻ Revoir</button>
      </div></section>

    <div class="film-iris"></div>
    <div class="film-grain"></div>
    <div class="film-bande haut"></div><div class="film-bande bas"></div>
    <div class="film-chap"><small></small><strong></strong></div>
    <div class="film-glou">${svgGlou()}</div>
    <p class="film-sous-titre" aria-live="polite"></p>
    <div class="film-entete">
      <span class="film-nom">${e.drapeau} ${echap(e.pays)}</span>
      <button class="film-btn" data-f="pause" aria-label="Pause">⏸</button>
      <button class="film-btn" data-f="son" aria-label="Musique">${son.actif ? '🔊' : '🔈'}</button>
      ${voix.disponible ? `<button class="film-btn ${voix.actif ? 'on' : ''}" data-f="voix" aria-label="Narration à voix haute" title="Narration à voix haute">🗣️</button>` : ''}
      <button class="film-btn" data-f="fermer" aria-label="Fermer le film">✕</button>
    </div>
    <nav class="film-chapitres" aria-label="Épisodes"></nav>`;
  document.body.appendChild(el);

  const $ = s => el.querySelector(s);
  const particules = monterScene($('.film-scene'), e, { densite: 1.2 });
  const glou = $('.glou');
  const sousTitre = $('.film-sous-titre');
  const btnPause = $('[data-f="pause"]');
  const irisEl = $('.film-iris'), chapEl = $('.film-chap');
  const humeur = h => { if (!h) return; glou.classList.remove('saute', 'mange', 'salue', 'etonne'); void glou.getBoundingClientRect(); glou.classList.add(h); };
  const relancer = n => { n.classList.remove('go'); void n.offsetWidth; n.classList.add('go'); };
  const seg = (duree, o = {}) => ({ duree, ...o });

  /* ---------------- Épisode 1 : le voyage sur la carte ---------------- */
  const can = $('.ep-carte'), ctx2 = can.getContext('2d');
  const [x0, y0] = projeter(maison.lat, maison.lon);
  let x1, y1;
  if (insolite) { x1 = x0 + 520; y1 = -520; }
  else { [x1, y1] = projeter(e.lat, e.lon); if (x1 - x0 > 2048) x1 -= 4096; else if (x0 - x1 > 2048) x1 += 4096; }
  const dpx = Math.hypot(x1 - x0, y1 - y0), chezNous = dpx < 20;
  // trajet en courbe de Bézier cubique (boucle autour de Rimouski pour le Québec)
  const B = chezNous
    ? [[x0, y0], [x0 + 230, y0 - 250], [x0 - 230, y0 - 250], [x0, y0]]
    : (() => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 - dpx * .3; return [[x0, y0], [x0 + (cx - x0) * 2 / 3, y0 + (cy - y0) * 2 / 3], [x1 + (cx - x1) * 2 / 3, y1 + (cy - y1) * 2 / 3], [x1, y1]]; })();
  const bez = t => { const u = 1 - t; return [0, 1].map(k => u * u * u * B[0][k] + 3 * u * u * t * B[1][k] + 3 * u * t * t * B[2][k] + t * t * t * B[3][k]); };
  const km = insolite || chezNous ? 0 : distanceKm(maison, e);
  const etoilesV = insolite ? Array.from({ length: 70 }, () => [x0 + rnd(-900, 1500), rnd(-1100, 60), rnd(1, 3.4)]) : [];
  const kmEl = $('.km'), kmLegende = $('.ep-compteur small');
  let arrive = false;

  function dessinerVoyage(tc, D) {
    const r = can.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
    if (can.width !== Math.round(r.width * dpr)) { can.width = Math.round(r.width * dpr); can.height = Math.round(r.height * dpr); }
    const W = can.width, H = can.height;
    const u = clamp(tc / D), pA = .14, pB = .82;
    const p = doux(clamp((u - pA) / (pB - pA)));
    const [px, py] = bez(p);
    const s = Math.sin(Math.PI * p);
    const large = chezNous ? 760 : Math.min(3400, Math.max(1000, dpx * 1.45));
    let w = lerp(640, large, s);
    if (u < pA) w = lerp(480, 640, doux(u / pA));
    if (u > pB) w = lerp(640, 500, doux((u - pB) / (1 - pB)));
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - dpx * .18;
    const cxv = lerp(px, mx, s * .65), cyv = lerp(py, my, s * .65);
    const k = W / w, h = H / k, vx = cxv - w / 2, vy = cyv - h / 2;
    const X = x => (x - vx) * k, Y = y => (y - vy) * k;
    ctx2.fillStyle = '#1c0f2b'; ctx2.fillRect(0, 0, W, H);
    // étoiles de l’espace (Zone Insolite)
    for (const [sx, sy, sr] of etoilesV) { ctx2.fillStyle = `rgba(255,244,214,${.4 + .6 * Math.abs(Math.sin(tc / 400 + sx))})`; ctx2.beginPath(); ctx2.arc(X(sx), Y(sy), sr * k * .6, 0, 7); ctx2.fill(); }
    if (carte) for (const dx of [-4096, 0, 4096]) {
      if (dx + 4096 < vx || dx > vx + w) continue;
      ctx2.drawImage(carte, X(dx), Y(0), 4096 * k, 2048 * k);
    }
    // trajet : pointillés puis traînée dorée
    ctx2.lineCap = 'round';
    ctx2.setLineDash([10 * k, 12 * k]); ctx2.lineWidth = 3 * k; ctx2.strokeStyle = 'rgba(254,250,244,.55)';
    ctx2.beginPath(); ctx2.moveTo(X(B[0][0]), Y(B[0][1])); ctx2.bezierCurveTo(X(B[1][0]), Y(B[1][1]), X(B[2][0]), Y(B[2][1]), X(B[3][0]), Y(B[3][1])); ctx2.stroke();
    ctx2.setLineDash([]); ctx2.lineWidth = 6 * k; ctx2.strokeStyle = couleur; ctx2.shadowColor = couleur; ctx2.shadowBlur = 18;
    ctx2.beginPath();
    for (let i = 0; i <= 60; i++) { const [a, b] = bez(p * i / 60); i ? ctx2.lineTo(X(a), Y(b)) : ctx2.moveTo(X(a), Y(b)); }
    ctx2.stroke(); ctx2.shadowBlur = 0;
    // repères
    const onde = (tc / 1400) % 1;
    const repere = (x, y, txt, actif) => {
      ctx2.fillStyle = couleur; ctx2.beginPath(); ctx2.arc(X(x), Y(y), 9 * k, 0, 7); ctx2.fill();
      ctx2.strokeStyle = '#fefaf4'; ctx2.lineWidth = 3 * k; ctx2.stroke();
      if (actif) { ctx2.strokeStyle = `rgba(245,201,122,${1 - onde})`; ctx2.lineWidth = 3 * k; ctx2.beginPath(); ctx2.arc(X(x), Y(y), (10 + onde * 40) * k, 0, 7); ctx2.stroke(); }
      ctx2.font = `800 ${Math.round(22 * k)}px "Nunito", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
      ctx2.textAlign = 'center'; ctx2.textBaseline = 'bottom';
      const tw = ctx2.measureText(txt).width + 22 * k;
      ctx2.fillStyle = 'rgba(20,11,29,.78)'; ctx2.beginPath(); ctx2.roundRect(X(x) - tw / 2, Y(y) - 58 * k, tw, 36 * k, 18 * k); ctx2.fill();
      ctx2.fillStyle = '#fefaf4'; ctx2.fillText(txt, X(x), Y(y) - 28 * k);
    };
    repere(x0, y0, '🏠 Rimouski', p < .05 || chezNous);
    if (!chezNous && !insolite && p > .6) repere(x1, y1, `${e.drapeau} ${e.ville}`, p >= 1);
    if (insolite && p > .6) { ctx2.font = `${Math.round(60 * k)}px "Segoe UI Emoji","Noto Color Emoji",sans-serif`; ctx2.textAlign = 'center'; ctx2.textBaseline = 'middle'; ctx2.fillText('🌐', X(x1), Y(y1)); }
    // l’avion de Glou
    const [ax, ay] = bez(Math.min(1, p + .01)), [bx, by] = bez(Math.max(0, p - .01));
    const ang = Math.atan2(ay - by, ax - bx);
    ctx2.save(); ctx2.translate(X(px), Y(py)); ctx2.rotate(ang + Math.PI / 4);
    ctx2.font = `${Math.round(46 * k * (w / 900) ** .35)}px "Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    ctx2.textAlign = 'center'; ctx2.textBaseline = 'middle'; ctx2.shadowColor = 'rgba(0,0,0,.5)'; ctx2.shadowBlur = 10;
    ctx2.fillText('✈️', 0, 0); ctx2.restore();
    // compteur
    if (insolite) { kmEl.textContent = Math.round(p * 400).toLocaleString('fr-CA') + ' km'; kmLegende.textContent = 'd’altitude… et au-delà !'; }
    else if (chezNous) { kmEl.textContent = '0 km'; kmLegende.textContent = 'on est à la maison !'; }
    else { kmEl.textContent = Math.round(km * p).toLocaleString('fr-CA') + ' km'; kmLegende.textContent = 'depuis Rimouski'; }
    if (p >= 1 && !arrive) { arrive = true; son.pop(); humeur('saute'); }
  }

  /* ---------------- Épisode 4 : les saveurs ---------------- */
  const secSaveurs = $('.ep-saveurs'), zone = $('.vedette-zone');
  function montrerProduit(p, i) {
    secSaveurs.classList.remove('astuce');
    const visuel = p.img ? `<img src="${p.img}" alt="">` : `<span class="vedette-emoji">${p.emoji}</span>`;
    zone.innerHTML = `<figure class="vedette"><div class="vedette-img">${visuel}</div>
      <figcaption><small>${echap(p.marque)}</small><strong>${echap(p.nom)}</strong>${p.format ? `<em>${echap(p.format)}</em>` : ''}</figcaption>
      <div class="puces-saveurs">${(p.saveurs || []).slice(0, 6).map((s, k) => `<span style="--k:${k}">${echap(s)}</span>`).join('')}</div>
      <span class="vedette-num">${i + 1} / ${prods.length}</span></figure>`;
    son.pop(); humeur(i % 2 ? 'mange' : 'saute');
  }

  /* ---------------- Épisode 7 : le quiz ---------------- */
  let repondu = false;
  const resultat = $('.quiz-resultat');
  function repondre(choix) {
    if (repondu || !quiz) return;
    repondu = true;
    const bon = choix === quiz.bonne;
    el.querySelectorAll('.quiz-btn').forEach(b => {
      b.disabled = true;
      const i = +b.dataset.choix;
      if (i === quiz.bonne) b.classList.add('bon');
      else if (i === choix) b.classList.add('faux');
    });
    if (bon) { son.bravo(); confettis(el); humeur('saute'); }
    else { son.oups(); humeur('etonne'); }
    const txt = (bon ? 'Bravo ! ' : choix < 0 ? 'Réponse : ' : 'Presque ! ') + quiz.explication;
    const s2 = chQuiz.segs[1]; s2.texte = txt; s2.duree = parle(txt) + 1200;
  }

  /* ---------------- Construction des épisodes ---------------- */
  const chapitres = [];
  const ajouter = (id, o) => chapitres.push({ ...EPISODES_FILM.find(x => x.id === id), ...o });

  const arrivee = insolite ? 'Cap sur… Internet ! On quitte la carte pour la Zone Insolite.'
    : chezNous ? 'Pas besoin d’aller loin : notre première escale, c’est chez nous !'
    : `Atterrissage à ${e.ville} ! ${Math.round(km).toLocaleString('fr-CA')} km de gourmandise. ${e.drapeau}`;
  ajouter('voyage', {
    humeur: 'salue',
    segs: [seg(4600, { texte: 'Décollage de Rimouski, notre port d’attache… Attache ta tuque !' }), seg(5200, { texte: arrivee })],
    entrer() { arrive = false; },
    maj: dessinerVoyage,
  });

  const secHist = $('.ep-histoire');
  const morceaux = e.histoire.flatMap(p => decouper(p));
  ajouter('histoire', {
    humeur: 'salue',
    segs: [seg(4200, { faire: () => secHist.classList.add('carton') }),
      ...morceaux.map((m, i) => seg(parle(m), { texte: m, faire: i ? null : () => secHist.classList.remove('carton') }))],
    maj: (t, D) => el.style.setProperty('--soir', clamp(t / D).toFixed(3)),
  });

  if (tr) ajouter('tradition', {
    humeur: 'etonne',
    segs: [seg(2600, { faire: () => son.pop() }), ...decouper(tr.texte).map(m => seg(parle(m), { texte: m }))],
  });

  ajouter('saveurs', {
    humeur: 'saute',
    segs: prods.length
      ? [...prods.map((p, i) => { const t = p.desc || `${p.nom}, de ${p.marque}${p.saveurs?.length ? ` : ${p.saveurs.slice(0, 3).join(', ')}…` : '.'}`; return seg(Math.max(4400, parle(t)), { texte: t, faire: () => montrerProduit(p, i) }); }),
        ...(e.astuce ? [seg(parle(e.astuce) + 600, { texte: `Le conseil de Glou : ${e.astuce}`, faire: () => { secSaveurs.classList.add('astuce'); humeur('mange'); } })] : [])]
      : [seg(5200, { texte: 'Les bonbons de cette escale sont encore dans l’avion… Ils arrivent bientôt en boutique !', faire: () => { zone.innerHTML = `<figure class="vedette"><div class="vedette-img"><span class="vedette-emoji">🧳</span></div><figcaption><strong>Bientôt en boutique</strong></figcaption></figure>`; } })],
  });

  if (mot) {
    const secMot = $('.ep-mot');
    const t1 = `En ${mot.langue.toLowerCase().startsWith('qu') ? 'québécois' : mot.langue.toLowerCase()}, on dit « ${mot.mot} ».`;
    ajouter('mot', {
      humeur: 'etonne',
      segs: [seg(2800, { faire: () => { voix.dire(mot.mot, mot.lang, { forcer: son.actif }); } }),
        seg(parle(t1), { texte: t1, faire: () => secMot.classList.add('pron') }),
        seg(parle(mot.sens), { texte: mot.sens, faire: () => { secMot.classList.add('sens'); humeur('saute'); } })],
      entrer() { secMot.classList.remove('pron', 'sens'); },
    });
  }

  const pSaviez = $('.film-saviez p');
  ajouter('saviez', {
    humeur: 'etonne',
    segs: [seg(parle(e.saviezVous) + 1200, { texte: e.saviezVous, cible: pSaviez })],
    entrer() { pSaviez.textContent = ''; },
  });

  let chQuiz = null;
  if (quiz) {
    ajouter('quiz', {
      humeur: 'saute',
      segs: [seg(1800, { texte: 'Petit quiz ! Choisis ta réponse…', attendre: () => !repondu, auto: () => repondre(-1) }), seg(3000, { texte: '', cible: resultat })],
      entrer() {
        repondu = false; resultat.textContent = '';
        el.querySelectorAll('.quiz-btn').forEach(b => { b.disabled = false; b.classList.remove('bon', 'faux'); });
      },
    });
    chQuiz = chapitres[chapitres.length - 1];
  }

  const compte = $('.fin-compte');
  const segFin = seg(enchainer ? 8000 : Infinity, { faire: () => { son.tampon(); humeur('mange'); onVu?.(e.id); } });
  ajouter('fin', {
    segs: [segFin],
    maj: t => { compte.textContent = segFin.duree === Infinity ? '' : `Prochain pays dans ${Math.max(0, Math.ceil((segFin.duree - t) / 1000))} s…`; },
  });

  /* ---------------- Barre des épisodes ---------------- */
  const nav = $('.film-chapitres');
  nav.innerHTML = chapitres.map((c, i) => `<button class="film-ch" data-ch="${i}" title="${echap(c.nom)}"><span class="film-ch-icone">${c.icone}</span><span class="film-ch-nom">${echap(c.nom)}</span><i></i></button>`).join('');
  const chips = [...nav.children];

  /* ---------------- Moteur ---------------- */
  const debutSeg = (c, i) => c.segs.slice(0, i).reduce((a, s) => a + s.duree, 0);
  const dureeChap = c => c.segs.reduce((a, s) => a + s.duree, 0);
  const indexSeg = (c, t) => { let a = 0; for (let i = 0; i < c.segs.length; i++) { a += c.segs[i].duree; if (t < a) return i; } return c.segs.length - 1; };

  let ic = 0, tc = 0, iseg = -1, entre = false, enPause = false, vivant = true, attente = 0, dernier = performance.now();

  function aller(i, transition = true) {
    voix.taire();
    ic = clamp(i, 0, chapitres.length - 1); iseg = -1; entre = false; attente = 0;
    tc = transition ? -480 : 0;
    if (transition) { relancer(irisEl); son.whoosh(); }
    chips.forEach((b, k) => { b.classList.toggle('actif', k === ic); b.classList.toggle('vu', k < ic); });
  }
  function entrerChap(c) {
    el.dataset.etape = c.id;
    sousTitre.textContent = '';
    chapEl.querySelector('small').textContent = `Épisode ${ic + 1} / ${chapitres.length}`;
    chapEl.querySelector('strong').textContent = `${c.icone} ${c.nom}`;
    relancer(chapEl);
    c.entrer?.();
    humeur(c.humeur);
  }
  function boucle(now) {
    if (!vivant) return;
    const dt = Math.min(100, Math.max(0, now - dernier)); dernier = now;
    let c = chapitres[ic];
    if (!enPause) {
      let suivant = tc + dt;
      if (suivant >= 0) {
        if (!entre) { entre = true; entrerChap(c); }
        const i = indexSeg(c, Math.max(0, tc)), s = c.segs[i], fin = debutSeg(c, i) + s.duree;
        if (iseg === i && suivant >= fin) {
          const attendre = s.attendre?.();
          if (attendre || (s.texte && voix.parle())) {
            suivant = fin - 1; attente += dt;
            if (attendre && enchainer && attente > 14000) s.auto?.();
          } else attente = 0;
        }
      }
      tc = suivant;
    }
    if (entre) {
      const D = dureeChap(c);
      if (tc >= D) {
        if (ic < chapitres.length - 1) aller(ic + 1);
        else if (enchainer) { fermer(onSuivant); return; }
      } else {
        const i = indexSeg(c, Math.max(0, tc)), s = c.segs[i];
        if (i !== iseg) {
          iseg = i; sousTitre.textContent = '';
          s.faire?.();
          if (s.texte) voix.dire(s.texte);
        }
        if (s.texte) {
          const n = Math.floor((tc - debutSeg(c, i)) / VITESSE);
          (s.cible || sousTitre).textContent = s.texte.slice(0, n);
          glou.classList.toggle('parle', n < s.texte.length && !enPause);
        } else glou.classList.remove('parle');
        c.maj?.(Math.max(0, tc), D);
        chips[ic].style.setProperty('--p', D === Infinity ? 1 : clamp(tc / D).toFixed(3));
      }
    }
    requestAnimationFrame(boucle);
  }

  function basculerPause(v = !enPause) {
    enPause = v; particules.pause = v; el.classList.toggle('pause', v);
    btnPause.textContent = v ? '▶' : '⏸'; btnPause.setAttribute('aria-label', v ? 'Lecture' : 'Pause');
    voix.pause(v);
    if (son.actif) v ? son.arreterMusique() : son.demarrerMusique(e.selection);
  }
  function fermer(apres) {
    if (!vivant) return;
    vivant = false; particules.stop(); voix.taire(); son.arreterMusique();
    el.classList.add('sort');
    removeEventListener('keydown', clavier);
    setTimeout(() => el.remove(), 450);
    onFin?.(); apres?.();
  }
  function clavier(ev) {
    if (ev.key === 'Escape') fermer();
    else if (ev.key === ' ' && !ev.target.closest?.('button')) { ev.preventDefault(); basculerPause(); }
    else if (ev.key === 'ArrowRight') aller(ic + 1);
    else if (ev.key === 'ArrowLeft') aller(ic - 1);
  }
  addEventListener('keydown', clavier);
  el.addEventListener('click', ev => {
    const ch = ev.target.closest('[data-ch]');
    if (ch) { if (enPause) basculerPause(false); aller(+ch.dataset.ch); return; }
    const choix = ev.target.closest('[data-choix]');
    if (choix) { repondre(+choix.dataset.choix); return; }
    const b = ev.target.closest('[data-f]'); if (!b) return;
    const f = b.dataset.f;
    if (f === 'pause') basculerPause();
    if (f === 'fermer' || f === 'lire') fermer();
    if (f === 'panier') fermer(onPanier);
    if (f === 'suivant') fermer(onSuivant);
    if (f === 'revoir') { basculerPause(false); aller(0); }
    if (f === 'rester') { segFin.duree = Infinity; b.remove(); compte.textContent = ''; }
    if (f === 'son') {
      const on = son.basculer(); b.textContent = on ? '🔊' : '🔈';
      on && !enPause ? son.demarrerMusique(e.selection) : son.arreterMusique();
    }
    if (f === 'voix') { const on = voix.basculer(); b.classList.toggle('on', on); if (on && iseg >= 0) { const s = chapitres[ic].segs[iseg]; if (s.texte) voix.dire(s.texte); } }
    if (f === 'prononcer' && mot) {
      const u = voix.dire(mot.mot, mot.lang, { forcer: true });
      if (!u) { b.nextElementSibling.dataset.info = 'voix non installée sur cet appareil'; b.parentElement.classList.add('sans-voix'); }
    }
  });

  if (son.actif) son.demarrerMusique(e.selection);
  const debut = Math.max(0, chapitres.findIndex(c => c.id === depart));
  aller(debut, false);
  requestAnimationFrame(t => { dernier = t; requestAnimationFrame(boucle); });
  requestAnimationFrame(() => el.classList.add('ouvert'));
  btnPause.focus();
  onOuvert?.();
}
