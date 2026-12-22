// Des photos de gamme aux vrais paquets 3D.
// Chaque photo du catalogue montre plusieurs saveurs : on découpe ici chaque paquet
// (quatre coins, en dixièmes de l’image) puis on le pose sur une forme 3D.
import * as THREE from 'three';

// [x, y, largeur, hauteur] ou les quatre coins : haut-gauche, haut-droite, bas-droite, bas-gauche.
const R = (s, x, y, w, h) => ({ s, q: [x, y, x + w, y, x + w, y + h, x, y + h] });
const Q = (s, ...q) => ({ s, q });

// forme : boite, sachet, tube, rouleau, ourson · t : largeur, hauteur, profondeur · blanc : détourer le fond blanc
export const PAQUETS = {
  'pepero.png': { forme: 'boite', t: [.74, 1.42, .2], v: [
    Q('Original', 8.27, .55, 9.66, .75, 9.66, 4.4, 8.27, 4.12), Q('Amande', 5.25, 5.35, 6.65, 5.55, 6.65, 9.15, 5.25, 8.85),
    Q('Fraise', 7.37, 5.25, 9.0, 5.3, 8.95, 9.1, 7.35, 8.9), Q('Choco Cookie', 2.28, .55, 3.68, .75, 3.68, 4.4, 2.28, 4.12),
    Q('Crunchy', .27, .55, 1.68, .75, 1.68, 4.4, .27, 4.12), Q('White Cookie', 1.2, 5.35, 2.62, 5.55, 2.62, 9.15, 1.2, 8.85),
    Q('Snowy Almond', 3.22, 5.35, 4.62, 5.55, 4.62, 9.15, 3.22, 8.85), Q('Sésame blanc', 4.28, .55, 5.68, .75, 5.68, 4.4, 4.28, 4.12),
    Q('Nude', 6.28, .55, 7.68, .75, 7.68, 4.4, 6.28, 4.12)] },
  'buldak.jpeg': { forme: 'sachet', t: [1.2, .98, .32], v: [
    R('Original', .05, .08, 3.15, 2.38), R('2x spicy', 3.35, .08, 3.2, 2.38), R('3x spicy', 6.72, .08, 3.2, 2.38),
    R('Carbonara crémeux', .05, 2.6, 3.15, 2.35), R('Taco', 3.35, 2.6, 3.2, 2.35), R('2x fromage', 6.72, 2.6, 3.2, 2.35),
    R('Yakisoba', .05, 5.12, 3.15, 2.3), R('Rosé', 3.35, 5.12, 3.2, 2.3), R('Habanero lime', .05, 7.62, 3.15, 2.3)] },
  'choco-pie.png': { forme: 'boite', t: [1.3, .92, .42], v: [
    R('Original', .12, 1.95, 2.95, 6.9), Q('Banane', 3.5, 2.25, 6.4, 1.35, 6.5, 8.6, 3.55, 9.25), Q('Thé au lait sucre brun', 7.12, 1.45, 9.55, 1.75, 9.6, 8.3, 7.12, 8.95)] },
  'binggrae.png': { forme: 'boite', t: [.62, 1.3, .42], v: [
    Q('Banane', 2.65, 1.0, 3.5, 2.0, 1.45, 4.8, .5, 3.85), Q('Fraise', 5.7, .35, 6.55, 1.35, 4.42, 4.15, 3.55, 3.2),
    Q('Melon', 6.15, 2.95, 7.0, 3.95, 4.92, 6.8, 4.05, 5.9), Q('Vanille', 3.25, 3.55, 4.12, 4.55, 2.02, 7.35, 1.1, 6.4), Q('Taro', 3.7, 6.15, 4.55, 7.15, 2.45, 9.95, 1.55, 9.0)] },
  'marine-boy.jpeg': { forme: 'boite', t: [1.3, .78, .34], v: [
    R('Poulet BBQ', .05, .95, 4.85, 2.65), R('Algues', 5.12, .95, 4.8, 2.65), R('Chocolat', .05, 3.78, 4.88, 2.68), R('Original', 5.12, 3.78, 4.8, 2.68), R('Crevettes grillées', .05, 6.62, 4.88, 2.7)] },
  'popin-cookin.png': { forme: 'boite', t: [1.15, 1.0, .42], v: [
    Q('Gâteaux', 5.15, 2.95, 7.1, 3.0, 7.0, 6.1, 5.2, 6.15), Q('Sushis', 7.4, 6.25, 9.55, 6.6, 9.5, 9.7, 7.4, 9.45),
    Q('Burgers', .18, 6.75, 2.15, 6.9, 2.15, 9.75, .18, 9.55), Q('Festival', 2.4, 3.2, 4.8, 3.3, 4.8, 6.1, 2.4, 6.2), Q('Crème glacée', 2.42, 6.6, 4.45, 6.7, 4.5, 9.75, 2.42, 9.55)] },
  'lays-chine.png': { forme: 'tube', t: [.6, 1.45, .6], v: [
    Q('Avocat', 1.12, 4.0, 1.9, 3.05, 4.35, 5.7, 3.4, 7.15), Q('Crevettes épicées', .5, 4.95, 1.05, 4.1, 3.6, 7.5, 2.95, 9.0), Q('Lime', 1.95, 2.8, 2.6, 2.0, 4.95, 4.8, 4.35, 5.85)] },
  'patisseries-chinoises.jpeg': { forme: 'sachet', t: [1.0, 1.02, .34], v: [
    Q('Toast', 6.55, 6.6, 9.0, 6.85, 8.95, 9.7, 6.35, 9.35), Q('Gâteau', 4.85, 2.1, 6.4, 2.5, 6.35, 5.9, 4.85, 5.8), Q('Haricots rouges', 6.5, 2.4, 8.05, 2.3, 8.05, 6.2, 6.5, 6.1), Q('Pain', 8.2, 2.2, 9.85, 2.15, 9.85, 6.6, 8.35, 6.4)] },
  'seiki-mochi.png': { forme: 'sachet', blanc: true, t: [.86, 1.2, .34], v: [
    R('Fraise', 5.45, 2.65, 1.65, 2.25), R('Matcha', 2.75, 2.6, 1.75, 2.3), R('Orange', 2.8, .1, 1.7, 2.25), R('Pêche blanche', .02, 5.12, 1.8, 2.35),
    R('Melon', .02, 7.55, 1.8, 2.4), R('Melon et chocolat', 8.2, 2.65, 1.6, 2.2), R('Lime', 5.45, .02, 1.7, 2.35), R('Gelée d’amande', 8.2, .02, 1.65, 2.3), R('Amazake', 5.38, 5.0, 1.85, 2.5), R('Kaki séché', .05, 2.55, 1.7, 2.35), R('Herbes', 2.95, 5.3, 1.45, 2.1), R('Daifuku au sel', 8.2, 5.15, 1.65, 2.3)] },
  'imei-choux.jpeg': { forme: 'boite', t: [1.3, .88, .34], v: [
    R('Chocolat', 3.55, 2.12, 3.0, 2.0), R('Fraise', .4, 2.12, 2.95, 2.0), R('Lait', 6.78, 2.12, 2.9, 2.0), R('Bleuet', .4, 4.68, 2.95, 2.05), R('Café', 3.55, 4.68, 3.0, 2.05)] },
  'alpenliebe.jpeg': { forme: 'sachet', t: [.92, 1.42, .34], v: [
    R('Assortiment', .35, 7.2, 1.5, 2.35), R('Fraise et crème', 1.98, 7.2, 1.42, 2.35), R('Pastèque', 2.45, 1.95, 1.62, 2.45), R('Matcha', 3.55, 7.2, 1.42, 2.35), R('Thé au lait', 6.62, 7.2, 1.42, 2.35),
    R('Café au lait', 8.12, 7.2, 1.5, 2.35), R('Raisin', 3.48, 4.62, 1.42, 2.35), R('Caramel', 6.52, 4.62, 1.5, 2.35)] },
  'oishi.jpeg': { forme: 'sachet', t: [.98, 1.3, .36], v: [
    R('Assortiment', .62, 3.35, 2.05, 3.1), R('Citron salé', 3.05, 3.65, 2.05, 3.0), R('Menthe', .55, 6.3, 2.15, 3.4), R('Litchi', 5.7, 6.7, 2.1, 3.1), R('Tamarin', .5, .5, 2.05, 2.7), R('Kumquat', 2.9, .4, 2.0, 2.75), R('Soda glacé au citron', 5.2, .5, 2.05, 2.95), R('Goyave', 3.05, 7.1, 2.2, 2.85)] },
  'calmar-bento.jpeg': { forme: 'sachet', t: [.92, 1.28, .18], v: [
    Q('Épicé', 2.6, 1.3, 5.3, .7, 6.8, 4.35, 3.95, 4.95), Q('Doux', .15, 2.0, 2.3, 1.3, 3.5, 5.6, .95, 6.1), Q('Piment', 2.25, 6.1, 5.3, 5.4, 6.9, 9.95, 3.3, 9.95)] },
  'lu.jpeg': { forme: 'boite', t: [1.5, .78, .32], v: [
    Q('Petit Écolier', 3.15, 2.88, 6.42, 2.85, 6.42, 5.5, 3.2, 5.45), Q('Napolitain', 3.05, 5.68, 6.68, 5.65, 6.68, 8.0, 3.05, 7.9), Q('Barquette chocolat', 7.0, 3.65, 9.65, 3.7, 9.65, 6.05, 7.0, 5.85), Q('Pim’s framboise', 6.65, 2.05, 9.45, 2.0, 9.45, 3.5, 6.65, 3.45)] },
  'haribo.jpeg': { forme: 'sachet', t: [1.1, 1.05, .36], v: [
    R('Butterflies', 2.2, 7.72, 1.45, 1.48), R('Happy Life', 8.35, 7.78, 1.35, 1.28), R('Matador Mix', 3.8, 7.72, 1.45, 1.5), R('Softy Mix', .62, 7.75, 1.42, 1.55), R('Twin Snakes', 5.38, 7.85, 1.45, 1.3), R('Phantasia', 7.0, 7.75, 1.25, 1.25)] },
  'ritter-sport.jpeg': { forme: 'boite', t: [1.05, 1.05, .15], v: [
    Q('Edition colorée', 3.3, 7.5, 5.95, 5.6, 7.2, 8.3, 4.65, 9.95), Q('Fraise-yaourt', 3.72, 2.2, 5.85, 1.0, 6.75, 2.5, 4.7, 3.55), Q('Raisin et noisettes', 6.45, 5.55, 8.65, 4.4, 9.8, 6.8, 7.6, 8.75), Q('Double caramel', 2.35, 4.6, 4.25, 3.45, 5.6, 5.35, 3.2, 7.0), Q('Menthe', 4.9, 3.65, 6.6, 2.75, 7.9, 4.25, 6.3, 5.5)] },
  'hobnobs.jpeg': { forme: 'rouleau', t: [1.35, .62, .62], v: [R('Avoine croquante', 2.15, 3.6, 5.75, 2.75)] },
  'duyvis.png': { forme: 'sachet', t: [1.0, 1.28, .4], v: [
    R('Bacon et fromage', 1.92, 3.3, 1.78, 2.3), R('BBQ et paprika', 3.82, 3.3, 1.78, 2.3), R('Cocktail', 5.85, 3.35, 1.8, 2.25), R('Provençale', 1.05, 5.78, 1.85, 2.3), R('Orientale', 3.08, 5.78, 1.85, 2.3), R('Pesto', 5.08, 5.78, 1.82, 2.3), R('Paprika épicé', 7.08, 5.78, 1.85, 2.3)] },
  'buiteman.png': { forme: 'boite', t: [.78, 1.3, .32], v: [
    R('Parmigiano Reggiano', .92, .8, 1.35, 8.5), R('Gruyère', 2.6, .8, 1.35, 8.5), R('Cheddar', 4.28, .8, 1.35, 8.5), R('Gouda', 5.97, .8, 1.35, 8.5), R('Gouda et ciboulette', 7.65, .8, 1.35, 8.5)] },
  'misura.jpeg': { forme: 'sachet', t: [1.45, .88, .42], v: [R('Fibrextra', .75, 2.42, 8.5, 5.15)] },
  'takis.jpeg': { forme: 'sachet', t: [1.0, 1.36, .38], v: [
    Q('Nacho intense', .5, 1.85, 2.3, 1.72, 2.05, 6.9, .5, 7.1), Q('Xtrem lime', 2.45, 1.95, 3.9, 1.7, 3.75, 5.35, 2.5, 5.6), Q('Chile limón', 4.1, 1.95, 5.3, 1.65, 5.28, 4.85, 4.1, 5.3), Q('Jalapeño', 6.6, 1.7, 7.7, 1.55, 7.62, 4.4, 6.6, 4.55), Q('Blue Heat', 7.8, 1.7, 8.75, 1.58, 8.65, 4.25, 7.8, 4.35)] },
  'chin-chin.jpeg': { forme: 'sachet', blanc: true, t: [.92, 1.4, .36], v: [
    R('Original', .02, 0, 2.7, 4.3), R('Vanille', 3.75, 0, 2.45, 4.2), R('Muscade', 7.25, 0, 2.7, 4.4), R('Citron', 1.45, 5.6, 2.72, 4.35), R('Cayenne', 5.95, 5.6, 2.62, 4.25)] },
  'plantain.jpeg': { forme: 'sachet', t: [1.02, 1.38, .4], v: [R('Poivron doux', 2.12, .55, 5.95, 8.9)] },
  'ayo.png': { forme: 'boite', t: [.86, 1.24, .36], v: [
    Q('Poulet yassa', 3.8, 3.42, 4.75, 3.5, 4.75, 8.35, 3.78, 8.4), Q('Waakye', 4.98, 3.5, 5.88, 3.55, 5.88, 8.25, 4.98, 8.25), Q('Soupe egusi', 6.18, 3.4, 7.1, 3.5, 7.08, 8.3, 6.15, 8.4), Q('Puff puff', 2.48, 3.45, 3.45, 3.5, 3.4, 8.3, 2.5, 8.25)] },
  'simba.png': { forme: 'sachet', t: [1.02, 1.36, .4], v: [R('Chutney', 2.72, 2.8, 2.4, 4.7), R('Bœuf grillé', 5.15, 2.85, 1.45, 4.6), R('Chakalaka', 1.45, 3.1, 1.24, 3.8)] },
  'bean-boozled.jpeg': { forme: 'boite', t: [1.6, .78, .26], v: [Q('Défi', 2.82, .92, 9.65, 3.5, 8.55, 6.5, 1.6, 3.8)] },
  'yummers-dalgona.png': { forme: 'boite', t: [1.6, .64, .28], v: [R('Vanille', .25, 3.0, 9.55, 3.42)] },
  'amos-peelerz.jpeg': { forme: 'sachet', t: [.92, 1.24, .3], v: [
    R('Mangue', .8, 3.35, 1.3, 3.1), R('Orange', 2.57, 3.35, 1.3, 3.1), R('Raisin', 4.35, 3.35, 1.3, 3.1), R('Banane', 6.13, 3.35, 1.3, 3.1), R('Pêche', 7.9, 3.35, 1.3, 3.1)] },
  'ourson-geant.jpeg': { forme: 'ourson', t: [1.0, 1.3, .7], v: [{ s: 'Framboise bleue', c: '#2f8fe8' }, { s: 'Mangue', c: '#ff9d2e' }, { s: 'Pomme verte', c: '#5cc93b' }] },
  'fandom.png': { forme: 'sachet', blanc: true, t: [.92, 1.34, .36], v: [R('Pac-Man', .22, .68, 2.0, 9.2), R('Space Invaders', 4.15, .68, 1.9, 9.2), R('Tetris', 7.95, .68, 1.98, 9.2)] },
  'efrutti.png': { forme: 'sachet', t: [1.02, 1.36, .28], v: [R('Cinéma', .85, .65, 8.45, 8.95)] },
};

/* ------------------------------------------------------------------ */
/* Découpe et redressement                                              */
/* ------------------------------------------------------------------ */
const images = new Map(), textures = new Map();
function image(src) {
  if (!images.has(src)) images.set(src, new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = src; }));
  return images.get(src);
}
async function decouper(src, v, def) {
  const im = await image(src);
  const W = 300, H = Math.round(W * def.t[1] / def.t[0]);
  const s = document.createElement('canvas'); s.width = im.naturalWidth; s.height = im.naturalHeight;
  const sx = s.getContext('2d', { willReadFrequently: true }); sx.drawImage(im, 0, 0);
  const S = sx.getImageData(0, 0, s.width, s.height).data, sw = s.width, sh = s.height;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), out = x.createImageData(W, H), D = out.data;
  const p = v.q.map((n, i) => n / 10 * (i % 2 ? sh : sw));
  let r = 0, g = 0, b = 0, n = 0;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const u = (i + .5) / W, w = (j + .5) / H;
    const X = Math.min(sw - 1.01, Math.max(0, (1 - w) * ((1 - u) * p[0] + u * p[2]) + w * ((1 - u) * p[6] + u * p[4]) - .5));
    const Y = Math.min(sh - 1.01, Math.max(0, (1 - w) * ((1 - u) * p[1] + u * p[3]) + w * ((1 - u) * p[7] + u * p[5]) - .5));
    const x0 = X | 0, y0 = Y | 0, fx = X - x0, fy = Y - y0, o = (j * W + i) * 4;
    for (let k = 0; k < 3; k++) {
      const a = S[(y0 * sw + x0) * 4 + k], d = S[(y0 * sw + x0 + 1) * 4 + k], e = S[((y0 + 1) * sw + x0) * 4 + k], f = S[((y0 + 1) * sw + x0 + 1) * 4 + k];
      D[o + k] = (a * (1 - fx) + d * fx) * (1 - fy) + (e * (1 - fx) + f * fx) * fy;
    }
    D[o + 3] = 255;
  }
  if (def.blanc) { // on retire le fond blanc relié aux bords
    const pile = [], vu = new Uint8Array(W * H);
    const pousse = (i, j) => { if (i < 0 || j < 0 || i >= W || j >= H) return; const k = j * W + i; if (vu[k] || (i > W * .13 && i < W * .87 && j > H * .06 && j < H * .94)) return; const o = k * 4; if (Math.min(D[o], D[o + 1], D[o + 2]) < 228) return; vu[k] = 1; pile.push(k); };
    for (let i = 0; i < W; i++) { pousse(i, 0); pousse(i, H - 1); }
    for (let j = 0; j < H; j++) { pousse(0, j); pousse(W - 1, j); }
    while (pile.length) { const k = pile.pop(), i = k % W, j = (k / W) | 0; D[k * 4 + 3] = 0; pousse(i + 1, j); pousse(i - 1, j); pousse(i, j + 1); pousse(i, j - 1); }
  }
  // couleur dominante du bord, pour les côtés de la boîte
  for (let j = 0; j < H; j += 3) for (const i of [4, 9, W - 10, W - 5]) { const o = (j * W + i) * 4; if (D[o + 3]) { r += D[o]; g += D[o + 1]; b += D[o + 2]; n++; } }
  x.putImageData(out, 0, 0);
  return { canvas: c, couleur: new THREE.Color().setRGB(r / n / 255, g / n / 255, b / n / 255, THREE.SRGBColorSpace) };
}
function etiquetteDessinee(it) { // produits sans photo : une jolie boîte de la maison
  const W = 300, H = 390, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), teinte = { '🍁': ['#8c2f16', '#e8843a'], '🍵': ['#2f5d34', '#9ac46a'] }[it.emoji] || ['#4a2411', '#b0713c'];
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, teinte[0]); g.addColorStop(1, teinte[1]); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.globalAlpha = .13; x.font = '44px "Noto Color Emoji","Segoe UI Emoji"'; for (let i = 0; i < 24; i++) x.fillText(it.emoji, (i % 4) * 84 - (Math.floor(i / 4) % 2) * 40, Math.floor(i / 4) * 72 + 34);
  x.globalAlpha = 1; x.strokeStyle = '#f5c97a'; x.lineWidth = 4; x.strokeRect(14, 14, W - 28, H - 28);
  x.fillStyle = '#fefaf4'; x.beginPath(); x.arc(W / 2, 148, 82, 0, 7); x.fill();
  x.font = '92px "Noto Color Emoji","Segoe UI Emoji"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(it.emoji, W / 2, 154);
  x.fillStyle = '#fefaf4'; x.font = '700 31px Fraunces, Georgia, serif';
  let l = '', y = 276; for (const m of it.nom.split(' ')) { if (x.measureText(l + ' ' + m).width > W - 60) { x.fillText(l.trim(), W / 2, y); y += 36; l = ''; } l += ' ' + m; } x.fillText(l.trim(), W / 2, y);
  x.font = '700 15px Nunito, sans-serif'; x.fillStyle = '#f5c97a'; x.fillText(it.marque.toUpperCase(), W / 2, H - 36);
  return { canvas: c, couleur: new THREE.Color(teinte[0]) };
}

/* ------------------------------------------------------------------ */
/* Formes                                                               */
/* ------------------------------------------------------------------ */
const geos = new Map();
const geo = (cle, f) => { if (!geos.has(cle)) geos.set(cle, f()); return geos.get(cle); };
function geoSachet(w, h, d) { // coussin gonflé, soudures plates en haut et en bas
  const nx = 18, ny = 24, pos = [], uv = [], idx = [];
  for (const face of [1, -1]) {
    const base = pos.length / 3;
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const u = i / nx, v = j / ny, a = Math.abs(2 * u - 1), b = Math.abs(2 * v - 1);
      const soude = Math.min(1, Math.max(0, (1 - b) / .16 - .32)); // bande de soudure
      const bombe = Math.pow(1 - Math.pow(a, 2.4), .62) * Math.sin(Math.min(1, soude) * Math.PI / 2);
      const pli = Math.sin(u * 31 + v * 4) * .012 * (1 - soude) + Math.sin(u * 9 + v * 13) * .012 * bombe;
      const pince = 1 - .05 * (1 - Math.pow(b, 3)) * soude;
      pos.push((u - .5) * w * pince, v * h, face * (bombe * d / 2 + pli + .004)); uv.push(u, v);
    }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = base + j * (nx + 1) + i, q = [k, k + 1, k + nx + 2, k, k + nx + 2, k + nx + 1];
      idx.push(...(face > 0 ? q : q.reverse()));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
function ourson(couleur) {
  const g = new THREE.Group();
  const m = new THREE.MeshPhysicalMaterial({ color: couleur, roughness: .12, clearcoat: 1, clearcoatRoughness: .1, emissive: couleur, emissiveIntensity: .22, transparent: true, opacity: .93 });
  const s = (x, y, z, r, ex = 1, ey = 1, ez = 1) => { const k = new THREE.Mesh(geo('sphere', () => new THREE.SphereGeometry(1, 28, 20)), m); k.position.set(x, y, z); k.scale.set(r * ex, r * ey, r * ez); k.castShadow = true; g.add(k); };
  s(0, .45, 0, .36, 1, 1.12, .85); s(0, .98, 0, .29, 1.08, .95, .92); s(-.23, 1.22, 0, .11); s(.23, 1.22, 0, .11);
  s(0, .93, .24, .12, 1.15, .85, .7); s(-.33, .6, .14, .13, 1, 1.35, 1); s(.33, .6, .14, .13, 1, 1.35, 1); s(-.24, .16, .2, .17, 1, .95, 1.35); s(.24, .16, .2, .17, 1, .95, 1.35);
  return g;
}

// Un article du panier → un objet 3D posé sur y = 0. `rang` fait varier la saveur des assortiments.
export async function creerPaquet(it, rang = 0) {
  const fichier = it.img?.split('/').pop(), def = PAQUETS[fichier] || { forme: 'boite', t: [.95, 1.24, .4], v: [{ s: '' }] };
  let i = def.v.findIndex(v => v.s === it.saveur); if (i < 0) i = rang % def.v.length;
  const v = def.v[i], [w, h, d] = def.t, g = new THREE.Group();
  g.userData = { largeur: w, hauteur: h, nom: it.nom, pid: it.pid, ligne: it.ligne };
  if (def.forme === 'ourson') { g.add(ourson(v.c)); return g; }
  const cle = `${fichier || it.nom}/${i}`;
  if (!textures.has(cle)) textures.set(cle, (v.q ? decouper(it.img, v, def) : document.fonts.load('700 31px Fraunces').catch(() => {}).then(() => etiquetteDessinee(it))).then(({ canvas, couleur }) => {
    const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const film = def.forme === 'sachet';
    const face = new THREE.MeshPhysicalMaterial({ map: t, roughness: film ? .34 : .48, metalness: film ? .12 : 0, clearcoat: film ? .55 : .25, clearcoatRoughness: .3, alphaTest: def.blanc ? .5 : 0 });
    const cote = new THREE.MeshPhysicalMaterial({ color: couleur, roughness: .5, clearcoat: .2 });
    const ombre = new THREE.MeshStandardMaterial({ color: couleur.clone().multiplyScalar(.6), roughness: .6 });
    return { face, cote, ombre, t };
  }));
  const m = await textures.get(cle);
  const poser = (geom, mat) => { const k = new THREE.Mesh(geom, mat); k.castShadow = k.receiveShadow = true; g.add(k); return k; };
  if (def.forme === 'sachet') poser(geo(`s${def.t}`, () => geoSachet(w, h, d)), m.face);
  else if (def.forme === 'boite') poser(geo(`b${def.t}`, () => new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0)), [m.cote, m.cote, m.cote, m.ombre, m.face, m.face]);
  else if (def.forme === 'tube') {
    const cyl = geo(`t${def.t}`, () => { const q = new THREE.CylinderGeometry(w / 2, w / 2, h, 40, 1, true).translate(0, h / 2, 0), uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, uv.getX(k) * 2 + .5); return q; });
    m.t.wrapS = THREE.RepeatWrapping; poser(cyl, m.face);
    const couv = poser(geo(`c${w}`, () => new THREE.CylinderGeometry(w / 2 + .02, w / 2 + .02, .07, 40)), m.ombre); couv.position.y = h;
  } else if (def.forme === 'rouleau') { // paquet de biscuits rond, bouts torsadés
    const r = h / 2;
    const cyl = geo(`r${def.t}`, () => { const q = new THREE.CylinderGeometry(r, r, w, 40, 1, true).rotateZ(Math.PI / 2).translate(0, r, 0), P = q.attributes.position, uv = q.attributes.uv; for (let k = 0; k < P.count; k++) uv.setXY(k, P.getX(k) / w + .5, Math.asin(Math.max(-1, Math.min(1, (P.getY(k) - r) / r))) / Math.PI + .5); return q; });
    poser(cyl, m.face);
    const violet = new THREE.MeshPhysicalMaterial({ color: '#33206e', roughness: .4, clearcoat: .5, side: THREE.DoubleSide });
    for (const k of [-1, 1]) { const b = poser(geo('bout', () => new THREE.LatheGeometry([[.31, 0], [.24, .06], [.08, .12], [.07, .17], [.2, .3]].map(([a, y]) => new THREE.Vector2(a, y)), 18)), violet); b.rotation.z = -k * Math.PI / 2; b.position.set(k * w / 2, r, 0); }
    g.userData.largeur = w + .5;
  }
  return g;
}
export { decouper };
