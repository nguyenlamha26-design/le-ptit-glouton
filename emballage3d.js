// L’atelier d’emballage en 3D : six contenants modélisés, rubans de satin, papier de soie,
// décorations et décors. Les paquets viennent de paquets.js.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { creerPaquet } from './paquets.js';

const { PI, sin, cos, abs, sign, pow, min, max, floor } = Math, TAU = PI * 2;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const hasard = graine => () => { graine = (graine * 16807) % 2147483647; return (graine - 1) / 2147483646; };
const nuance = (c, l, s = 0) => new THREE.Color(c).offsetHSL(0, s, l);
const EMOJI = '"Noto Color Emoji","Segoe UI Emoji"';

/* ------------------------------------------------------------------ */
/* Textures dessinées                                                   */
/* ------------------------------------------------------------------ */
function toile(w, h, dessin) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; dessin(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function coeur(x, cx, cy, r) { x.beginPath(); x.moveTo(cx, cy + r); x.bezierCurveTo(cx - r * 1.7, cy - r * .1, cx - r * .8, cy - r * 1.2, cx, cy - r * .35); x.bezierCurveTo(cx + r * .8, cy - r * 1.2, cx + r * 1.7, cy - r * .1, cx, cy + r); x.fill(); }
function etoile(x, cx, cy, r) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -PI / 2 + i * PI / 5, q = i % 2 ? r * .45 : r; x.lineTo(cx + cos(a) * q, cy + sin(a) * q); } x.fill(); }
export function dessinerMotif(x, S, couleur, motif) {
  const clair = new THREE.Color(couleur).getHSL({}).l > .62;
  x.fillStyle = couleur; x.fillRect(0, 0, S, S);
  const encre = clair ? '#' + nuance(couleur, -.2, .05).getHexString() : '#fff3d9', or = clair ? '#c9932e' : '#f0c464', q = S / 4;
  x.fillStyle = encre;
  if (motif === 'pois') for (const [a, b] of [[1, 1], [3, 3], [1, 3], [3, 1], [0, 0], [2, 2], [4, 4], [0, 4], [4, 0], [2, 0], [2, 4], [0, 2], [4, 2]]) { x.fillStyle = (a + b) % 4 ? encre : or; x.beginPath(); x.arc(a * q, b * q, S * .045, 0, 7); x.fill(); }
  if (motif === 'rayures') for (let i = 0; i < 4; i++) { x.fillStyle = encre; x.globalAlpha = .75; x.fillRect(i * q, 0, q * .42, S); x.globalAlpha = 1; x.fillStyle = or; x.fillRect(i * q + q * .62, 0, q * .06, S); }
  if (motif === 'vichy') { x.globalAlpha = .42; for (let i = 0; i < 4; i++) { x.fillRect(i * q, 0, q / 2, S); x.fillRect(0, i * q, S, q / 2); } x.globalAlpha = 1; }
  if (motif === 'etoiles') { x.fillStyle = or; etoile(x, q, q, S * .1); etoile(x, 3 * q, 3 * q, S * .1); x.fillStyle = encre; etoile(x, 3 * q, q, S * .05); etoile(x, q, 3 * q, S * .05); }
  if (motif === 'coeurs') { x.fillStyle = clair ? '#e0506e' : '#fff3d9'; coeur(x, q, q, S * .11); coeur(x, 3 * q, 3 * q, S * .11); x.fillStyle = or; coeur(x, 3 * q, q, S * .06); coeur(x, q, 3 * q, S * .06); }
}
const motifTex = (couleur, motif, rx = 1, ry = 1) => { const t = toile(256, 256, (x, S) => dessinerMotif(x, S, couleur, motif)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
const cuirTex = () => { const h = hasard(7), t = toile(256, 256, (x, S) => { x.fillStyle = '#a4582a'; x.fillRect(0, 0, S, S); for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${h() > .5 ? '255,200,140' : '50,18,4'},${.04 + h() * .07})`; x.beginPath(); x.arc(h() * S, h() * S, 1 + h() * 5, 0, 7); x.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const kraftTex = () => { const h = hasard(11), t = toile(256, 256, (x, S) => { x.fillStyle = '#c9a06b'; x.fillRect(0, 0, S, S); for (let i = 0; i < 1300; i++) { x.strokeStyle = `rgba(${h() > .5 ? '255,235,200' : '90,55,20'},${.08 + h() * .1})`; const a = h() * S, b = h() * S; x.beginPath(); x.moveTo(a, b); x.lineTo(a + h() * 14 - 7, b + h() * 5); x.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const medaillonTex = (fond, encre) => toile(256, 256, (x, S) => { x.fillStyle = fond; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.strokeStyle = encre; x.lineWidth = 4; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.stroke(); x.lineWidth = 1.5; x.beginPath(); x.arc(128, 128, 104, 0, 7); x.stroke(); x.fillStyle = encre; x.textAlign = 'center'; x.font = '600 27px Fraunces, Georgia, serif'; x.fillText('Le P’tit', 128, 108); x.font = '700 44px Fraunces, Georgia, serif'; x.fillText('Glouton', 128, 152); x.font = '700 14px Nunito, sans-serif'; x.fillText('RIMOUSKI', 128, 184); });
const drapeauTex = d => toile(128, 128, x => { x.fillStyle = '#fefaf4'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.font = `74px ${EMOJI}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(d, 64, 70); });
const halo = () => toile(64, 64, x => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,240,190,1)'); g.addColorStop(.25, 'rgba(255,205,110,.65)'); g.addColorStop(1, 'rgba(255,180,70,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
function etiquetteTex(message) {
  return toile(640, 400, (x, W, H) => {
    x.fillStyle = '#fffaf0'; x.fillRect(0, 0, W, H); x.strokeStyle = '#c9932e'; x.lineWidth = 5; x.strokeRect(20, 20, W - 40, H - 40); x.lineWidth = 1.5; x.strokeRect(30, 30, W - 60, H - 60);
    x.fillStyle = '#4a2411'; x.textAlign = 'center'; const txt = message.trim() || 'Le tour du monde, à croquer';
    let taille = 68, l;
    do { taille -= 4; x.font = `italic 600 ${taille}px Fraunces, Georgia, serif`; l = ['']; for (const m of txt.split(/\s+/)) { if (l.at(-1) && x.measureText(l.at(-1) + ' ' + m).width > W - 130) l.push(m); else l[l.length - 1] = (l.at(-1) + ' ' + m).trim(); } } while (taille > 24 && (l.length * taille * 1.15 > H - 150 || l.some(s => x.measureText(s).width > W - 100)));
    l.forEach((s, i) => x.fillText(s, W / 2, H / 2 - 12 + (i - (l.length - 1) / 2) * taille * 1.15 + taille * .3));
    x.font = '700 20px Nunito, sans-serif'; x.fillStyle = '#a8692e'; x.fillText('LE P’TIT GLOUTON', W / 2, H - 50);
  });
}

/* ------------------------------------------------------------------ */
/* Outils de géométrie                                                  */
/* ------------------------------------------------------------------ */
// Surface paramétrique : f(u, v) → [x, y, z]
function surface(f, nu, nv, ru = 1, rv = 1) {
  const p = [], uv = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { p.push(...f(i / nu, j / nv)); uv.push(i / nu * ru, j / nv * rv); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const k = j * (nu + 1) + i; ix.push(k, k + 1, k + nu + 2, k, k + nu + 2, k + nu + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
const tube = (pts, r, n = 40, ferme = false, rad = 7) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, ferme), n, r, rad, ferme);
// Pour fusionner des formes de couleurs différentes en un seul objet
function teinter(g, c) { g = g.index ? g.toNonIndexed() : g; const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }
const poser = (g, { p = [0, 0, 0], r = [0, 0, 0], s = 1 }) => g.applyMatrix4(new THREE.Matrix4().compose(V(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), Array.isArray(s) ? V(...s) : V(s, s, s)));
const bord = (a, rx, rz, e = 1) => [sign(cos(a)) * pow(abs(cos(a)), e) * rx, sign(sin(a)) * pow(abs(sin(a)), e) * rz]; // ellipse (e = 1) ou rectangle arrondi (e ≈ .3)

function mesh(parent, g, m, o = {}) {
  const k = new THREE.Mesh(g, m); k.castShadow = o.ombre !== false; k.receiveShadow = true;
  if (o.p) k.position.set(...o.p); if (o.r) k.rotation.set(...o.r); if (o.s) Array.isArray(o.s) ? k.scale.set(...o.s) : k.scale.setScalar(o.s);
  parent.add(k); return k;
}
const mat = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .6, ...o });
const satin = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .34, sheen: .8, sheenRoughness: .35, sheenColor: nuance(c, .22), clearcoat: .25, clearcoatRoughness: .4, side: THREE.DoubleSide });
const laiton = () => new THREE.MeshStandardMaterial({ color: '#d9a441', metalness: 1, roughness: .28 });
const peint = (o = {}) => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .55, side: THREE.DoubleSide, ...o });

/* ------------------------------------------------------------------ */
/* Rubans, papier, étiquettes                                           */
/* ------------------------------------------------------------------ */
// Une boucle : la bande sort vers l’avant, revient par l’arrière, pincée au centre.
const boucle = (L, l, prof) => surface((u, v) => {
  const s = sin(PI * u), w = l * (.3 + .7 * pow(s, .7)), k = v - .5, pli = cos(k * PI * 5) * .035 * (1 - s);
  return [L * pow(s, .85), k * w + s * .04, prof * sin(TAU * u) + pli + (1 - 4 * k * k) * .05 * s];
}, 36, 10);
const pan = (L, l, dx, ph = 0) => surface((u, v) => { // extrémité libre, coupée en V
  const k = v - .5, bout = u > .999 ? abs(k) * .26 - .13 : 0;
  return [dx * pow(u, .8) + k * l * (.35 + .65 * min(1, u * 3)), -L * u - bout, .06 + .13 * sin(u * 7 + ph) * u + cos(k * PI * 4) * .025 * (1 - u)];
}, 28, 8);
function noeud(style, couleur) {
  const g = new THREE.Group(), m = satin(couleur), B = (L, l, prof, rx, ry, rz, z = 0) => { const h = new THREE.Group(); mesh(h, boucle(L, l, prof), m); h.rotation.set(rx, ry, rz, 'ZYX'); h.position.z = z; g.add(h); };
  if (style === 'pompon') {
    for (const [n, L, inc, z] of [[9, .78, .12, 0], [8, .68, .55, .07], [6, .54, .95, .13], [3, .38, 1.3, .18]]) for (let i = 0; i < n; i++) B(L, .3, .15, .5, -inc, i / n * TAU + inc * 2, z);
    for (const [dx, L, ph] of [[-.55, 1.15, 0], [.55, 1.05, 2], [-.15, 1.3, 4]]) mesh(g, pan(L, .26, dx, ph), m, { p: [0, 0, -.02] });
    return g;
  }
  if (style === 'royal') {
    for (const [L, l, rz, z] of [[1.15, .5, -.12, -.03], [.98, .46, .38, .05], [.66, .4, .14, .14]]) { B(L, l, .26, .45, 0, rz, z); B(L, l, .26, .45, 0, PI - rz, z); }
    for (const [dx, L, ph] of [[-.75, 1.35, 0], [.75, 1.25, 2], [-.3, 1.55, 3.4], [.34, 1.5, 5]]) mesh(g, pan(L, .32, dx, ph), m, { p: [0, 0, -.03] });
  } else {
    B(.98, .56, .3, .45, 0, .2); B(.98, .56, .3, .45, 0, PI - .2);
    mesh(g, pan(1.3, .34, -.5, 0), m); mesh(g, pan(1.2, .34, .52, 2), m);
  }
  mesh(g, new THREE.SphereGeometry(.19, 20, 14), m, { s: [1, 1.05, .8], p: [0, 0, .14] });
  return g;
}
// Couronne de papier de soie froissé le long d’un bord
function soie(parent, { rx, rz, y, e = 1, h = .55, couleur, motif, dehors = 1.06 }) {
  const t = motif === 'uni' ? null : motifTex(couleur, motif, 9, 1);
  [[0, 1, 0], [.7, 1.18, -.03]].forEach(([ph, k, c]) => {
    const g = surface((u, v) => {
      const a = u * TAU, dents = abs(sin(a * 4 + ph)) * .6 + abs(sin(a * 13 + ph * 3)) * .4;
      const avant = sin(a) > 0 ? .62 : 1, H = h * k * (.45 + .75 * dents) * avant, f = .84 + v * (dehors - .84) + sin(a * 26 + v * 3 + ph) * .022 * v;
      const [x, z] = bord(a, rx * f, rz * f, e); return [x, y - .28 + (H + .28) * v + sin(a * 33 + ph) * .025 * v, z];
    }, 150, 5);
    mesh(parent, g, new THREE.MeshPhysicalMaterial({ color: t ? '#fff' : nuance(couleur, c), map: t, roughness: .8, side: THREE.DoubleSide, flatShading: true, sheen: .4, sheenColor: '#fff' }));
  });
  mesh(parent, surface((u, v) => { const [x, z] = bord(u * TAU, rx * .86 * v, rz * .86 * v, e); return [x, y - .22 + sin(u * 40) * .05 * v + (1 - v) * .12, z]; }, 60, 5), new THREE.MeshPhysicalMaterial({ color: nuance(couleur, -.03), roughness: .85, flatShading: true, side: THREE.DoubleSide }));
}
const froisse = (() => { let g; return () => { if (!g) { g = new THREE.IcosahedronGeometry(1, 3); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .13 * sin(x * 7 + y * 5) * cos(z * 8) + .09 * sin(y * 13 + x * 11); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); } return g.clone(); }; })();
// Frisure de papier : petits copeaux bouclés
function frisure(parent, { rx, rz, y, couleur, n = 150 }) {
  const h = hasard(31), g = surface((u, v) => [cos(u * 9) * .09, (u - .5) * .42, sin(u * 9) * .09 + (v - .5) * .05], 16, 1);
  const im = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .75 }), n), M = new THREE.Matrix4(), Qn = new THREE.Quaternion();
  for (let i = 0; i < n; i++) { const a = h() * TAU, r = pow(h(), .5); M.compose(V(cos(a) * rx * r, y + h() * .16, sin(a) * rz * r), Qn.setFromEuler(new THREE.Euler(h() * 3, h() * 6, h() * 3)), V(1, 1, 1).multiplyScalar(.7 + h() * .7)); im.setMatrixAt(i, M); im.setColorAt(i, nuance(couleur, (h() - .6) * .16)); }
  im.castShadow = im.receiveShadow = true; parent.add(im);
}
const bandeau = (parent, rx, rz, y, l, m, e = 1) => mesh(parent, surface((u, v) => { const [x, z] = bord(-u * TAU, rx, rz, e); return [x, y + (v - .5) * l, z]; }, 96, 1), m);
const autocollant = (parent, d, p, r, s = .27) => mesh(parent, new THREE.CircleGeometry(s, 32), new THREE.MeshPhysicalMaterial({ map: drapeauTex(d), transparent: true, roughness: .4, clearcoat: .5, polygonOffset: true, polygonOffsetFactor: -2 }), { p, r, ombre: false });
function fanion(parent, d, p, r) { // mini drapeau sur pique
  const g = new THREE.Group(); mesh(g, new THREE.CylinderGeometry(.018, .018, 1.3, 8), mat('#e8c890'), { p: [0, .65, 0] });
  const t = toile(192, 128, x => { x.fillStyle = '#fefaf4'; x.fillRect(0, 0, 192, 128); x.font = `118px ${EMOJI}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(d, 96, 72); });
  mesh(g, surface((u, v) => [u * .62, 1 + v * .4, sin(u * 5) * .045], 14, 1), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: .7 }));
  mesh(g, new THREE.SphereGeometry(.045, 12, 8), laiton(), { p: [0, 1.42, 0] }); g.position.set(...p); g.rotation.set(...r); parent.add(g);
}

/* ------------------------------------------------------------------ */
/* Végétaux et gourmandises décoratives                                 */
/* ------------------------------------------------------------------ */
const verts = ['#7fa287', '#93b39a', '#6c9077'];
function eucalyptus(h) {
  const parts = [teinter(tube([V(0, 0, 0), V(.05, .6, .05), V(.02, 1.2, 0), V(.14, 1.75, -.05)], .018, 18, false, 5), '#6b5a3c')];
  for (let i = 0; i < 15; i++) { const y = .3 + i * .1, a = i * 2.4, s = .2 * (1.1 - i * .045); parts.push(teinter(poser(new THREE.CircleGeometry(1, 12), { p: [cos(a) * s * .95, y, sin(a) * s * .95], r: [-.9 + h() * .5, PI / 2 - a, h() * .5], s: [s * .8, s, s] }), verts[i % 3])); }
  return mergeGeometries(parts);
}
function fleur(h, c, genre) {
  const H = 1.25 + h() * .4, parts = [teinter(tube([V(0, 0, 0), V(.04, H * .5, .03), V(0, H, 0)], .017, 10, false, 5), '#7d8f55')];
  if (genre === 0) { // marguerite
    for (let k = 0; k < 2; k++) for (let i = 0; i < 12; i++) { const a = (i + k * .5) / 12 * TAU; parts.push(teinter(poser(new THREE.SphereGeometry(1, 8, 6), { p: [cos(a) * .19, H + .03 + k * .03, sin(a) * .19], r: [0, -a, .28 + k * .2], s: [.14, .018, .05] }), k ? nuance(c, .05) : c)); }
    parts.push(teinter(poser(new THREE.SphereGeometry(.085, 14, 10), { p: [0, H + .06, 0], s: [1, .65, 1] }), '#e3a127'));
  } else if (genre === 1) { // renoncule : pétales en spirale
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .025 + i * .0075; parts.push(teinter(poser(new THREE.SphereGeometry(1, 9, 7, 0, PI), { p: [cos(a) * r, H + .12 - i * .0045, sin(a) * r], r: [0, PI / 2 - a, 0], s: [.055 + i * .0042, .11, .035] }), nuance(c, .1 - i * .006))); }
  } else { // gypsophile
    for (let i = 0; i < 24; i++) { const a = i * 2.4, r = .05 + .32 * h(), y = H + h() * .35 - .05; parts.push(teinter(poser(new THREE.IcosahedronGeometry(.042, 1), { p: [cos(a) * r, y, sin(a) * r] }), i % 5 ? '#fffdf6' : nuance(c, .12))); if (i % 2) parts.push(teinter(tube([V(0, H - .35, 0), V(cos(a) * r * .5, H - .1, sin(a) * r * .5), V(cos(a) * r, y, sin(a) * r)], .007, 4, false, 4), '#8a9a62')); }
  }
  return mergeGeometries(parts);
}
function sapin(h) { const parts = [teinter(tube([V(0, 0, 0), V(.5, .06, 0), V(1.1, 0, .05)], .024, 10, false, 5), '#5c3d22')]; for (let i = 0; i < 90; i++) { const x = .08 + i * .0115, a = i * 2.4, l = .24 * (1.2 - x * .7); parts.push(teinter(poser(new THREE.ConeGeometry(.014, l, 4), { p: [x + l * .3, .04 + cos(a) * l * .38, sin(a) * l * .42], r: [a, 0, 0] }), ['#2f6b45', '#3c7d52', '#27593a'][i % 3])); } return mergeGeometries(parts); }
const spiraleTex = c => toile(256, 256, x => { x.fillStyle = '#fffaf2'; x.fillRect(0, 0, 256, 256); for (let k = 0; k < 6; k++) { x.fillStyle = k % 2 ? c : nuance(c, .2).getStyle(); x.beginPath(); for (let i = 0; i <= 40; i++) { const r = i * 3.6, a = k * TAU / 6 + i * .1; x.lineTo(128 + cos(a) * r, 128 + sin(a) * r); } for (let i = 40; i >= 0; i--) { const r = i * 3.6, a = k * TAU / 6 + i * .1 + .55; x.lineTo(128 + cos(a) * r, 128 + sin(a) * r); } x.fill(); } });
function sucette(c) {
  const g = new THREE.Group(), t = spiraleTex(c), face = new THREE.MeshPhysicalMaterial({ map: t, roughness: .15, clearcoat: 1 });
  mesh(g, new THREE.CylinderGeometry(.03, .03, 1.5, 10), mat('#fffaf2', { roughness: .4 }), { p: [0, .75, 0] });
  mesh(g, new THREE.CylinderGeometry(.38, .38, .13, 40), [mat(c, { clearcoat: 1, roughness: .2 }), face, face], { p: [0, 1.75, 0], r: [PI / 2, 0, 0] }); return g;
}
function canne() { const t = toile(64, 64, x => { x.fillStyle = '#fffaf2'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#d32f2f'; for (let i = -1; i < 3; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32 + 15, 0); x.lineTo(i * 32 + 47, 64); x.lineTo(i * 32 + 32, 64); x.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(12, 1); const g = new THREE.Group(); mesh(g, tube([V(0, 0, 0), V(0, .7, 0), V(0, 1.35, 0), V(.14, 1.68, 0), V(.42, 1.68, 0), V(.52, 1.4, 0)], .07, 60, false, 14), new THREE.MeshPhysicalMaterial({ map: t, roughness: .15, clearcoat: 1 })); return g; }
function papillote(c) { const g = new THREE.Group(), m = mat(c, { roughness: .25, clearcoat: 1, side: THREE.DoubleSide }); mesh(g, new THREE.SphereGeometry(.15, 18, 14), m, { s: [1.25, 1, 1] }); for (const k of [-1, 1]) mesh(g, new THREE.ConeGeometry(.14, .2, 10, 1, true), m, { p: [k * .26, 0, 0], r: [0, 0, k * PI / 2] }); return g; }
const coeurGeo = () => { const s = new THREE.Shape(); s.moveTo(0, -.9); s.bezierCurveTo(-1.6, .1, -.8, 1.25, 0, .42); s.bezierCurveTo(.8, 1.25, 1.6, .1, 0, -.9); return new THREE.ExtrudeGeometry(s, { depth: .28, bevelSize: .16, bevelThickness: .16, bevelSegments: 5, curveSegments: 18 }).center(); };

/* ------------------------------------------------------------------ */
/* Les six emballages                                                   */
/* ------------------------------------------------------------------ */
// places : [x, y, z, inclinaison, taille, rang] ; tiges : points où planter les décorations.
const T = (l, s) => l.map(([x, y, z, k = 0]) => [x, y, z, -x * .07, s, k]);
export const PLACES = {
  panier: T([[0, 1.3, .92], [-1.08, 1.3, .78], [1.08, 1.3, .78], [-.56, 1.95, .28, 1], [.56, 1.95, .28, 1], [-1.52, 1.85, .16, 1], [1.52, 1.85, .16, 1], [0, 2.6, -.28, 2], [-1.04, 2.52, -.34, 2], [1.04, 2.52, -.34, 2], [-.5, 3.18, -.8, 3], [.5, 3.18, -.8, 3], [-1.32, 3.0, -.8, 3], [1.32, 3.0, -.8, 3]], .92),
  bouquet: T([[0, 2.5, 1.12], [-.95, 2.6, .85], [.95, 2.6, .85], [-.5, 3.3, .5, 1], [.5, 3.3, .5, 1], [-1.42, 3.2, .25, 1], [1.42, 3.2, .25, 1], [0, 4.05, -.05, 2], [-.98, 3.98, -.1, 2], [.98, 3.98, -.1, 2], [-.5, 4.7, -.5, 3], [.5, 4.7, -.5, 3]], .84).map(([x, y, z, , s, k]) => [x, y, z, -x * .2, s, k]),
  boite: T([[0, 1.18, .66], [-1.1, 1.18, .64], [1.1, 1.18, .64], [-.56, 1.86, .1, 1], [.56, 1.86, .1, 1], [-1.42, 1.78, .02, 1], [1.42, 1.78, .02, 1], [-.52, 2.5, -.48, 2], [.52, 2.5, -.48, 2]], 1),
  valise: T([[-.54, .88, .76], [.54, .88, .76], [-1.58, .88, .72], [1.58, .88, .72], [0, 1.52, .18, 1], [-1.08, 1.5, .15, 1], [1.08, 1.5, .15, 1], [-.54, 2.12, -.4, 2], [.54, 2.12, -.4, 2], [-1.55, 2.05, -.4, 2], [1.55, 2.05, -.4, 2], [0, 2.65, -.75, 3]], .92),
  bocal: T([[-.46, .72, .82], [.46, .72, .82], [0, 1.42, .78], [-.9, 1.36, .28], [.9, 1.36, .28], [-.46, 2.02, .3], [.46, 2.02, .3], [0, 1.95, -.4]], .74),
  sac: T([[0, 1.98, .46], [-.94, 1.98, .42], [.94, 1.98, .42], [-.48, 2.62, .04, 1], [.48, 2.62, .04, 1], [-1.12, 2.5, -.04, 1], [1.12, 2.5, -.04, 1], [0, 3.25, -.36, 2], [-.88, 3.15, -.4, 2], [.88, 3.15, -.4, 2]], .9),
};
const TIGES = {
  panier: [[-1.75, 1.2, -.1, .1, .42], [1.75, 1.2, -.1, .1, -.42], [-1.35, 1.35, -.75, -.25, .3], [1.35, 1.35, -.75, -.25, -.3], [-.75, 1.7, -1, -.25, .14], [.75, 1.7, -1, -.25, -.14], [-1.9, 1.05, .45, .45, .6], [1.9, 1.05, .45, .45, -.6]],
  bouquet: [[-1.0, 2.35, .3, .05, .36], [1.0, 2.35, .3, .05, -.36], [-.95, 2.7, -.5, -.18, .3], [.95, 2.7, -.5, -.18, -.3], [-.45, 3.55, -.75, -.2, .16], [.45, 3.55, -.75, -.2, -.16], [-.95, 2.05, .5, .3, .34], [.95, 2.05, .5, .3, -.34]],
  boite: [[-1.65, .95, -.4, 0, .34], [1.65, .95, -.4, 0, -.34], [-1.25, 1.1, -.8, -.2, .22], [1.25, 1.1, -.8, -.2, -.22], [-.6, 1.5, -.9, -.2, .1], [.6, 1.5, -.9, -.2, -.1], [-1.72, .8, .35, .35, .55], [1.72, .8, .35, .35, -.55]],
  valise: [[-2.0, .7, .1, .1, .45], [2.0, .7, .1, .1, -.45], [-1.9, .9, -.5, -.05, .3], [1.9, .9, -.5, -.05, -.3], [-1.1, 1.3, -.7, 0, .16], [1.1, 1.3, -.7, 0, -.16], [-2.05, .6, .7, .4, .6], [2.05, .6, .7, .4, -.6]],
  bocal: [[-1.75, 0, .75, .2, .35], [1.75, 0, .75, .2, -.35], [-1.95, 0, .1, 0, .3], [1.95, 0, .1, 0, -.3], [-1.6, 0, -.8, -.15, .16], [1.6, 0, -.8, -.15, -.16], [-2.05, 0, .5, .3, .5], [2.05, 0, .5, .3, -.5]],
  sac: [[-1.35, 1.75, -.1, .05, .36], [1.35, 1.75, -.1, .05, -.36], [-1.05, 1.9, -.55, -.2, .24], [1.05, 1.9, -.55, -.2, -.24], [-.5, 2.3, -.6, -.2, .1], [.5, 2.3, -.6, -.2, -.1], [-1.4, 1.7, .35, .4, .55], [1.4, 1.7, .35, .4, -.55]],
};
// noeud : [x, y, z, taille] · guirlande : [rayon x, rayon z, y bas, y haut] · vue : [hauteur visée, distance]
const REPERES = {
  panier: { noeud: [0, .92, 1.62, .82], guirlande: [2.2, 1.68, .25, 1.35], vue: [2.2, 13.9] },
  bouquet: { noeud: [0, 1.38, .5, .95], guirlande: [2.0, 1.55, 2.0, 2.8], vue: [2.7, 15.6] },
  boite: { noeud: [0, .78, 1.24, .82], guirlande: [2.05, 1.32, .2, 1.3], vue: [1.85, 13] },
  valise: { noeud: [-1.35, .52, 1.44, .55], guirlande: [2.42, 1.44, .1, 1.05], vue: [1.85, 13.4] },
  bocal: { noeud: [0, 3.14, 1.14, .55], guirlande: [1.62, 1.62, .3, 2.7], vue: [1.9, 12.4] },
  sac: { noeud: [0, 1.98, .98, .56], guirlande: [1.62, 1.02, .3, 2.1], vue: [2.1, 13] },
};

const CONSTRUIRE = {
  panier(g, o) {
    const RX = y => 1.66 + .2 * y, RZ = y => 1.12 + .2 * y, H = 1.45, N = 44, parts = [], h = hasard(5);
    for (let r = 0; r < 15; r++) { // brins tressés, un dessus, un dessous
      const y = .07 + r * (H / 15), c = nuance('#c58a4a', (h() - .5) * .09);
      parts.push(teinter(surface((u, v) => {
        const a = u * TAU, b = v * TAU, d = cos(a * N / 2 + r * PI) * .05 + cos(b) * .05; const [x, z] = bord(a, RX(y) + d, RZ(y) + d); return [x, y + sin(b) * .054, z];
      }, N * 5, 6), c));
    }
    for (let i = 0; i < N; i++) { const a = (i + .0) / N * TAU, [x0, z0] = bord(a, RX(0), RZ(0)), [x1, z1] = bord(a, RX(H), RZ(H)); parts.push(teinter(tube([V(x0, 0, z0), V((x0 + x1) / 2, H / 2, (z0 + z1) / 2), V(x1, H, z1)], .032, 4, false, 5), '#9c6430')); }
    for (const ph of [0, PI]) for (const [y, k] of [[H + .02, .085], [.02, .06]]) parts.push(teinter(surface((u, v) => { const a = u * TAU, t = a * 26 + ph, b = v * TAU, d = cos(t) * k * .8 + cos(b) * k; const [x, z] = bord(a, RX(y) + d, RZ(y) + d); return [x, y + sin(t) * k * .8 + sin(b) * k, z]; }, 420, 7), ph ? '#d79a56' : '#b27638'));
    for (const ph of [0, TAU / 3, 2 * TAU / 3]) parts.push(teinter(tube(Array.from({ length: 90 }, (_, i) => { const u = i / 89, a = PI * u, t = u * 60 + ph; return V(-cos(a) * (2.02 + cos(t) * .07), 1.1 + pow(sin(a), .8) * 3.55 + cos(t) * .07 * sin(a), sin(t) * .08); }), .068, 180, false, 7), ph ? '#c08344' : '#d79a56'));
    mesh(g, mergeGeometries(parts), peint({ roughness: .62, clearcoat: .15 }));
    mesh(g, new THREE.CylinderGeometry(1, 1, .06, 48), mat('#9c6430'), { s: [1.62, 1, 1.08], p: [0, .05, 0] });
    mesh(g, surface((u, v) => { const [x, z] = bord(-u * TAU, RX(v * H) - .07, RZ(v * H) - .07); return [x, v * H, z]; }, 60, 1), mat('#6b3f1c', { side: THREE.DoubleSide }));
    soie(g, { rx: 1.95, rz: 1.4, y: H, couleur: o.papier, motif: o.motif, h: .55 }); frisure(g, { rx: 1.6, rz: 1.05, y: H - .12, couleur: o.papier });
    const m = satin(o.ruban); mesh(g, surface((u, v) => { const y = .92 + (v - .5) * .34, [x, z] = bord(-u * TAU, RX(y) + .12, RZ(y) + .12); return [x, y, z]; }, 96, 2), m);
    mesh(g, tube(Array.from({ length: 70 }, (_, i) => { const u = i / 69, a = PI * (.06 + u * .88), t = u * 44; return V(-cos(a) * (2.02 + cos(t) * .17), 1.1 + pow(sin(a), .8) * 3.55 + cos(t) * .17 * sin(a), sin(t) * .17); }), .05, 220, false, 5), m, { s: [1, 1, 1] });
    if (o.stickers) o.drapeaux.slice(0, 4).forEach((d, i) => fanion(g, d, [[-1.75, 1.25, .55], [1.45, 1.25, .75], [-1.15, 2.2, -.95], [1.0, 2.3, -1]][i], [.12, 0, [.32, -.3, .16, -.14][i]]));
  },
  bouquet(g, o) {
    const cornet = (r0, r1, dents, base, haut, m, ru, dec = 0) => mesh(g, surface((u, v) => {
      const a = u * TAU, avant = (1 + sin(a)) / 2, H = haut + (1 - avant) * 1.1 - avant * .15 + abs(sin(a * dents / 2 + dec)) * .3;
      const y = base + (H - base) * v, k = r0 + (r1 - r0) * pow(v, .92) + sin(a * dents + dec) * .09 * v; return [cos(a) * k * 1.08, y, sin(a) * k * .86];
    }, 160, 14, ru, 2), m);
    const kr = kraftTex(); kr.repeat.set(3, 1);
    cornet(.4, 1.86, 11, 1.38, 2.5, new THREE.MeshPhysicalMaterial({ map: o.motif === 'uni' ? null : motifTex(o.papier, o.motif, 2, 1), color: o.motif === 'uni' ? o.papier : '#fff', roughness: .7, side: THREE.DoubleSide, emissive: o.papier, emissiveIntensity: .36 }), 4);
    cornet(.26, 1.58, 9, 1.4, 2.86, new THREE.MeshPhysicalMaterial({ color: nuance(o.papier, .05), emissive: nuance(o.papier, .05), emissiveIntensity: .32, roughness: .85, side: THREE.DoubleSide }), 4, 1);
    mesh(g, surface((u, v) => { const a = u * TAU, k = .37 + pow(1 - v, 1.4) * .62 + sin(a * 11) * .06 * (1 - v); return [cos(a) * k, .02 + v * 1.38 + abs(sin(a * 5)) * .08 * (1 - v), sin(a) * k]; }, 120, 8, 3, 1), new THREE.MeshStandardMaterial({ map: kr, roughness: .85, side: THREE.DoubleSide }));
    mesh(g, new THREE.SphereGeometry(1.5, 32, 16, 0, TAU, 0, PI / 2), mat(nuance(o.papier, -.04), { flatShading: true, roughness: .9 }), { p: [0, 2.05, -.1], s: [1, .75, .75] });
    const m = satin(o.ruban); for (const y of [1.28, 1.4, 1.52]) mesh(g, new THREE.TorusGeometry(.42, .08, 8, 40), m, { p: [0, y, 0], r: [PI / 2 + (y - 1.4) * .8, 0, 0], s: [1, 1, 1.2] });
    const h = hasard(17), feuilles = []; // feuillage de base, toujours présent
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; feuilles.push(poser(eucalyptus(h), { p: [cos(a) * .72, 2.3, sin(a) * .5 - .15], r: [sin(a) * .42, h() * 6, -cos(a) * .55], s: .95 })); }
    mesh(g, mergeGeometries(feuilles), peint());
    if (o.stickers) o.drapeaux.slice(0, 4).forEach((d, i) => fanion(g, d, [[-1.35, 2.5, .75], [1.05, 2.5, .95], [-.8, 3.8, -.6], [.55, 3.9, -.6]][i], [.1, 0, [.4, -.35, .2, -.16][i]]));
  },
  boite(g, o) {
    const t = motifTex(o.papier, o.motif, 1, 1), W = 3.8, D = 2.3, H = 1.45, m = satin(o.ruban), or = laiton();
    const paroi = (w, x, z, r) => { const q = t.clone(); q.repeat.set(w * .75, H * .75); q.needsUpdate = true; mesh(g, new RoundedBoxGeometry(w, H, .09, 3, .035), new THREE.MeshPhysicalMaterial({ map: q, roughness: .42, clearcoat: .4, clearcoatRoughness: .3 }), { p: [x, H / 2, z], r: [0, r, 0] }); };
    paroi(W, 0, D / 2, 0); paroi(W, 0, -D / 2, 0); paroi(D, W / 2, 0, PI / 2); paroi(D, -W / 2, 0, PI / 2);
    mesh(g, new THREE.BoxGeometry(W, .08, D), mat('#4a2411'), { p: [0, .04, 0] });
    for (const z of [-1, 1]) mesh(g, new THREE.BoxGeometry(W + .12, .035, .12), or, { p: [0, H, z * D / 2] }); for (const x of [-1, 1]) mesh(g, new THREE.BoxGeometry(.12, .035, D + .1), or, { p: [x * W / 2, H, 0] });
    bandeau(g, W / 2 + .062, D / 2 + .062, .78, .34, m, .02); for (const z of [-1, 1]) mesh(g, new THREE.BoxGeometry(.34, H, .02), m, { p: [0, H / 2, z * (D / 2 + .056)] });
    // le couvercle, appuyé derrière
    const c = new THREE.Group(), choco = mat('#5a2c13', { roughness: .4, clearcoat: .5 });
    mesh(c, new RoundedBoxGeometry(W + .25, D + .3, .42, 4, .05), choco); mesh(c, new THREE.BoxGeometry(.34, D + .32, .44), m); mesh(c, new THREE.BoxGeometry(W + .27, .34, .44), m);
    for (const y of [-1, 1]) mesh(c, new THREE.BoxGeometry(W + .1, .025, .43), or, { p: [0, y * (D / 2 + .02), 0] });
    mesh(c, new THREE.CircleGeometry(.4, 40), new THREE.MeshPhysicalMaterial({ map: medaillonTex('#fff6e2', '#7B3F1E'), transparent: true, roughness: .4 }), { p: [-1.15, .68, .225], ombre: false });
    c.position.set(.75, 1.32, -1.75); c.rotation.set(-.22, 0, -.09); g.add(c);
    const n = noeud(o.noeud, o.ruban); n.scale.setScalar(.7); n.position.set(1.0, 2.2, -1.62); n.rotation.set(-.22, 0, -.09); g.add(n);
    soie(g, { rx: 1.86, rz: 1.1, e: .32, y: H, couleur: o.motif === 'uni' ? nuance(o.papier, .06).getStyle() : o.papier, motif: 'uni', h: .5, dehors: 1.0 }); frisure(g, { rx: 1.6, rz: .9, y: H - .15, couleur: o.papier });
    if (o.stickers) o.drapeaux.slice(0, 4).forEach((d, i) => autocollant(g, d, [[-1.4, 1.18, 0], [1.4, 1.18, 0], [-1.35, .32, 0], [1.38, .32, 0]][i].with(2, D / 2 + .07), [0, 0, [.2, -.18, -.12, .14][i]], .22));
  },
  valise(g, o) {
    const W = 4.6, D = 2.6, H = 1.05, cu = cuirTex(); cu.repeat.set(2, 1); const cuir = new THREE.MeshPhysicalMaterial({ map: cu, roughness: .5, clearcoat: .3, clearcoatRoughness: .5 }), brun = mat('#5a2c13', { roughness: .5, clearcoat: .3 }), or = laiton();
    const cadre = (p, z) => { // coque creuse : quatre parois arrondies et un fond
      for (const k of [-1, 1]) { mesh(p, new RoundedBoxGeometry(W, z, .12, 3, .05), cuir, { p: [0, z / 2, k * D / 2] }); mesh(p, new RoundedBoxGeometry(.12, z, D, 3, .05), cuir, { p: [k * W / 2, z / 2, 0] }); }
      mesh(p, new THREE.BoxGeometry(W, .1, D), cuir, { p: [0, .05, 0] });
      for (const a of [-1, 1]) for (const b of [-1, 1]) mesh(p, new RoundedBoxGeometry(.34, .34, .34, 4, .09), or, { p: [a * (W / 2 - .1), .16, b * (D / 2 - .1)] });
      for (const x of [-1.35, 1.35]) { for (const k of [-1, 1]) mesh(p, new THREE.BoxGeometry(.28, z, .04), brun, { p: [x, z / 2, k * (D / 2 + .07)] }); mesh(p, new THREE.BoxGeometry(.28, .04, D + .1), brun, { p: [x, -.005, 0] }); }
      for (const k of [-1, 1]) mesh(p, new THREE.BoxGeometry(W + .1, .06, .05), or, { p: [0, z, k * (D / 2 + .05)] });
    };
    const bas = new THREE.Group(); cadre(bas, H); g.add(bas);
    const haut = new THREE.Group(); cadre(haut, .62); // couvercle ouvert, doublé de papier
    const lin = motifTex(o.papier, o.motif, 3.4, 2); mesh(haut, new THREE.PlaneGeometry(W - .14, D - .14), new THREE.MeshPhysicalMaterial({ map: lin, roughness: .8 }), { p: [0, .13, 0], r: [-PI / 2, 0, 0] });
    for (const x of [-1, 1]) mesh(haut, new THREE.BoxGeometry(.14, .02, D - .1), satin(o.ruban), { p: [x * 1.5, .17, 0], r: [0, x * .5, 0] });
    if (o.stickers) o.drapeaux.slice(0, 5).forEach((d, i) => autocollant(haut, d, [[-1.75, .19, -.75], [1.75, .19, -.75], [-.6, .19, -.9], [.6, .19, -.88], [0, .19, -.35]][i], [-PI / 2, 0, [.2, -.2, -.1, .12, 0][i]], .3));
    haut.rotation.x = PI / 2 - .2; haut.position.set(0, H + D / 2 * cos(.2) + .02, -D / 2 - .1 - D / 2 * sin(.2)); g.add(haut);
    mesh(g, tube([V(-.5, .62, D / 2 + .06), V(-.46, .5, D / 2 + .3), V(0, .44, D / 2 + .38), V(.46, .5, D / 2 + .3), V(.5, .62, D / 2 + .06)], .075, 30, false, 10), brun);
    for (const x of [-.5, .5]) mesh(g, new THREE.TorusGeometry(.12, .035, 8, 20), or, { p: [x, .62, D / 2 + .1] });
    for (const x of [-1.35, 1.35]) mesh(g, new RoundedBoxGeometry(.4, .3, .08, 3, .03), or, { p: [x, .74, D / 2 + .11] });
    if (o.stickers) o.drapeaux.slice(0, 4).forEach((d, i) => autocollant(g, d, [[1.85, .55, 0], [-1.9, .6, 0], [.85, .32, 0], [-.85, .3, 0]][i].with(2, D / 2 + .075), [0, 0, [-.2, .2, .15, -.1][i]], .24));
    soie(g, { rx: 2.2, rz: 1.2, e: .3, y: H - .05, couleur: o.papier, motif: 'uni', h: .4, dehors: 1.0 }); frisure(g, { rx: 1.9, rz: 1, y: H - .2, couleur: o.papier });
  },
  bocal(g, o) {
    const profil = [[0, .02], [1.35, .02], [1.52, .1], [1.58, .3], [1.58, 2.55], [1.5, 2.8], [1.22, 2.98], [1.16, 3.06], [1.16, 3.3]].map(([x, y]) => new THREE.Vector2(x, y));
    const verre = new THREE.MeshPhysicalMaterial({ color: '#f4fbff', transparent: true, opacity: .17, roughness: .03, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.8, side: THREE.DoubleSide, depthWrite: false });
    const v = mesh(g, new THREE.LatheGeometry(new THREE.SplineCurve(profil).getPoints(70), 80), verre, { ombre: false }); v.renderOrder = 5;
    for (const [r, y] of [[1.52, .08], [1.19, 3.06]]) { const k = mesh(g, new THREE.TorusGeometry(r, .045, 10, 80), new THREE.MeshPhysicalMaterial({ color: '#e9f6ff', transparent: true, opacity: .5, roughness: .05, clearcoat: 1 }), { p: [0, y, 0], r: [PI / 2, 0, 0], ombre: false }); k.renderOrder = 6; }
    // dragées au fond
    const h = hasard(9), n = 380, im = new THREE.InstancedMesh(new THREE.SphereGeometry(.13, 16, 12), new THREE.MeshPhysicalMaterial({ roughness: .18, clearcoat: 1 }), n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), tons = ['#f0607e', '#F5C97A', '#3FB58E', '#6E9BE8', '#fffaf2', '#E8843A', o.ruban];
    for (let i = 0; i < n; i++) { const a = h() * TAU, r = pow(h(), .5) * 1.4; M.compose(V(cos(a) * r, .16 + h() * .72, sin(a) * r), q.setFromEuler(new THREE.Euler(h() * 6, h() * 6, 0)), V(1.15, .85, 1)); im.setMatrixAt(i, M); im.setColorAt(i, new THREE.Color(tons[i % tons.length])); } im.castShadow = im.receiveShadow = true; g.add(im);
    // tissu froncé sur le couvercle
    mesh(g, new THREE.CylinderGeometry(1.2, 1.2, .24, 60), laiton(), { p: [0, 3.36, 0] });
    mesh(g, surface((u, w) => { const a = -u * TAU, f = sin(a * 17) * .07; if (w < .55) { const k = w / .55; return [cos(a) * 1.25 * k, 3.58 - pow(k, 5) * .1 + .06 * (1 - k * k), sin(a) * 1.25 * k]; } const k = (w - .55) / .45, r = 1.26 - sin(min(1, k * 2.2) * PI) * .05 + max(0, k - .45) * .8 + f * k; return [cos(a) * r, 3.48 - k * .5 + abs(sin(a * 8.5)) * .07 * k, sin(a) * r]; }, 200, 22, 6, 3), new THREE.MeshPhysicalMaterial({ map: motifTex(o.papier, o.motif, 1, 1), roughness: .8, side: THREE.DoubleSide, sheen: .5, sheenColor: '#fff' }));
    const m = satin(o.ruban); bandeau(g, 1.3, 1.3, 3.14, .17, m);
    mesh(g, new THREE.CircleGeometry(.36, 40), new THREE.MeshPhysicalMaterial({ map: medaillonTex('#5a2c13', '#F5C97A'), transparent: true, roughness: .5 }), { p: [0, .42, 1.62], ombre: false }).renderOrder = 8;
    if (o.stickers) o.drapeaux.slice(0, 4).forEach((d, i) => { const a = [.72, -.72, 1.12, -1.12][i], y = [.55, .55, 2.4, 2.4][i]; autocollant(g, d, [sin(a) * 1.62, y, cos(a) * 1.62], [0, a, 0], .23).renderOrder = 8; });
  },
  sac(g, o) {
    const W = 3, D = 1.8, H = 2.35, k = kraftTex(); k.repeat.set(4, 2); const m = new THREE.MeshStandardMaterial({ map: k, roughness: .88, side: THREE.DoubleSide });
    mesh(g, surface((u, v) => { const [x, z] = bord(-u * TAU, W / 2 * (1 - .02 * sin(v * PI)), D / 2, .07), c = abs(x) > W / 2 - .04 ? -sign(x) * .16 * v * (1 - min(1, abs(z) / (D / 2))) : 0; return [x + c, v * H + (v > .99 ? (floor(u * 120) % 2 ? .05 : 0) : 0), z]; }, 240, 16), m);
    mesh(g, new THREE.BoxGeometry(W - .02, .04, D - .02), m, { p: [0, .02, 0] });
    mesh(g, new THREE.PlaneGeometry(W * .985, .62), new THREE.MeshPhysicalMaterial({ map: motifTex(o.papier, o.motif, 3.6, .75), roughness: .6 }), { p: [0, .4, D / 2 + .012], ombre: false });
    const cord = satin(o.ruban); for (const z of [-1, 1]) { mesh(g, tube([V(-.62, H - .3, z * (D / 2 + .03)), V(-.6, H + .5, z * (D / 2 + .02)), V(-.3, H + 1.05, z * D / 2), V(.3, H + 1.05, z * D / 2), V(.6, H + .5, z * (D / 2 + .02)), V(.62, H - .3, z * (D / 2 + .03))].map(p => z > 0 ? p.setY(p.y > H ? H - .3 - (p.y - H) * .62 : p.y).setZ(D / 2 + .07) : p), .045, 50, false, 8), cord); for (const x of [-.62, .62]) mesh(g, new THREE.TorusGeometry(.075, .025, 8, 20), laiton(), { p: [x, H - .3, z * (D / 2 + .02)] }); }
    mesh(g, new THREE.CircleGeometry(.52, 48), new THREE.MeshPhysicalMaterial({ map: medaillonTex('#5a2c13', '#F5C97A'), transparent: true, roughness: .5 }), { p: [0, 1.06, D / 2 + .1], ombre: false });
    soie(g, { rx: W / 2 - .02, rz: D / 2 - .02, e: .3, y: H, couleur: o.papier, motif: o.motif, h: .7, dehors: 1.02 }); frisure(g, { rx: 1.2, rz: .6, y: H - .1, couleur: o.papier, n: 110 });
    if (o.stickers) o.drapeaux.slice(0, 4).forEach((d, i) => autocollant(g, d, [[-1.12, 1.75, 0], [1.12, 1.75, 0], [-1.05, 1.0, 0], [1.05, 1.0, 0]][i].with(2, D / 2 + .02), [0, 0, [.2, -.2, -.12, .15][i]], .23));
  },
};

/* ------------------------------------------------------------------ */
/* Décorations et décors                                                */
/* ------------------------------------------------------------------ */
const PALETTE_FLEURS = ['#f3a6b8', '#fff4e0', '#f2b65a', '#d96a7f', '#c9a7e8'];
function garnir(g, o, brillants) {
  const pts = TIGES[o.type], D = new Set(o.deco), h = hasard(41);
  const planter = (faire, [x, y, z, rx, rz], s = 1) => poser(faire, { p: [x, y, z], r: [rx, 0, rz], s });
  if (D.has('feuillage')) mesh(g, mergeGeometries([0, 1, 2, 3, 6, 7].flatMap(i => [0, 1].map(k => planter(eucalyptus(h).rotateY(h() * 6), [pts[i][0], pts[i][1], pts[i][2], pts[i][3] + (k ? .28 : -.05), pts[i][4] * (k ? 1.35 : .85)], .95)))), peint());
  if (D.has('fleurs')) { const l = [], r = o.type === 'bocal' ? 1 : .84; pts.forEach((p, i) => { for (let k = 0; k < 3; k++) l.push(planter(fleur(h, PALETTE_FLEURS[(i + k) % 5], (i + k) % 3), [p[0] * r + (h() - .5) * .25, p[1] + (o.type === 'bocal' ? 0 : .12), p[2] * r + (h() - .5) * .2, p[3] * .7 + (h() - .5) * .35, p[4] * .72 + (h() - .5) * .3], 1.05)); }); mesh(g, mergeGeometries(l), peint({ roughness: .7 })); }
  if (D.has('sucettes')) [['#e8435a', 0], ['#3FB58E', 1], ['#b57bff', 4], ['#f09a2e', 5]].forEach(([c, i]) => { const p = pts[i], s = o.ambiance === 'noel' && i < 2 ? canne() : sucette(c); s.position.set(p[0], p[1] + .15, p[2]); s.rotation.set(p[3], i % 2 ? -.25 : .25, p[4]); s.scale.setScalar(.95); g.add(s); });
  if (D.has('lumieres')) {
    const [rx, rz, y0, y1] = REPERES[o.type].guirlande, tours = o.type === 'bocal' ? 4 : 2.5, f = u => { const a = u * TAU * tours + .6, y = y0 + (y1 - y0) * u + sin(a * 5) * .05; const e = { boite: .3, valise: .3, sac: .3 }[o.type] || 1, k = o.type === 'panier' ? .86 + y * .1 : o.type === 'bouquet' ? .72 + (y - y0) * .35 : 1, [x, z] = bord(a, rx * k, rz * k, e); return V(x, y, z); };
    mesh(g, tube(Array.from({ length: 160 }, (_, i) => f(i / 159)), .012, 420, false, 4), mat('#8a6a3a', { metalness: .6 }), { ombre: false });
    const n = o.type === 'bocal' ? 64 : 48, im = new THREE.InstancedMesh(new THREE.SphereGeometry(.05, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff0b8' }), n), M = new THREE.Matrix4(), pos = [];
    for (let i = 0; i < n; i++) { const p = f((i + .5) / n); im.setMatrixAt(i, M.makeTranslation(p)); pos.push(p.x, p.y, p.z); } g.add(im);
    const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const eclat = new THREE.Points(b, new THREE.PointsMaterial({ map: halo(), size: .55, transparent: true, depthWrite: false, blending: o.ambiance === 'nuit' || o.ambiance === 'noel' ? THREE.AdditiveBlending : THREE.NormalBlending })); eclat.renderOrder = 9; g.add(eclat); brillants.push(eclat);
  }
  if (D.has('confettis')) {
    const n = 170, im = new THREE.InstancedMesh(new THREE.CircleGeometry(.065, 5), new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, roughness: .25, metalness: .35 }), n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), c = [o.ruban, '#f5c97a', '#f0607e', '#3FB58E', '#6E9BE8', '#d9a441'];
    for (let i = 0; i < n; i++) { const a = h() * TAU, r = 1.9 + h() * 1.45; M.compose(V(cos(a) * r, .012 + h() * .02, sin(a) * r), q.setFromEuler(new THREE.Euler(-PI / 2 + (h() - .5) * .5, (h() - .5) * .5, h() * 6)), V(1, .8 + h() * .6, 1)); im.setMatrixAt(i, M); im.setColorAt(i, new THREE.Color(c[i % c.length])); } im.receiveShadow = true; g.add(im);
  }
  if (D.has('bonbons')) ['#e8435a', '#f5c97a', '#3FB58E', '#6E9BE8', '#f0607e', '#E8843A', '#b57bff', '#e8435a'].forEach((c, i) => { const b = papillote(c), a = [.12, 1.4, 1.75, 2.08, 2.4, 2.75, -.2, 3.05][i], r = 2.75 + (i % 3) * .22; b.position.set(cos(a) * r, .15, sin(a) * r); b.rotation.set(h(), h() * 6, 0); b.scale.setScalar(1.05); g.add(b); });
}
export const DECORS = {
  boutique: { ciel: ['#fff6e6', '#f3d3a2', '#d9a066'], sol: '#c98f56', plateau: '#fffaf0', lumiere: '#fff1dc', bokeh: ['255,240,200', '255,205,140'], pluie: 'or' },
  fete: { ciel: ['#fff1f4', '#ffc7d3', '#f79bb0'], sol: '#f2a3b3', plateau: '#ffffff', lumiere: '#fff4f0', bokeh: ['255,255,255', '255,225,150'], pluie: 'confetti' },
  noel: { ciel: ['#3f7a5c', '#1c4a37', '#0d2a20'], sol: '#5b2620', plateau: '#fff8ea', lumiere: '#ffe6c2', bokeh: ['255,205,110', '255,120,90'], pluie: 'neige' },
  amour: { ciel: ['#ffe9ec', '#f7a8b6', '#c94f6b'], sol: '#b8455e', plateau: '#fff6f4', lumiere: '#ffeae6', bokeh: ['255,255,255', '255,170,185'], pluie: 'coeur' },
  nuit: { ciel: ['#4a4690', '#231f52', '#0f0c28'], sol: '#2a2356', plateau: '#e8e2ff', lumiere: '#ffe9d0', bokeh: ['190,180,255', '255,215,140'], pluie: 'etoile' },
};
function fondTex(d, nuit) {
  return toile(1024, 1024, (x, S) => {
    const g = x.createRadialGradient(S * .5, S * .42, 40, S * .5, S * .5, S * .8); d.ciel.forEach((c, i) => g.addColorStop([0, .5, 1][i], c)); x.fillStyle = g; x.fillRect(0, 0, S, S);
    const h = hasard(23); for (let i = 0; i < 46; i++) { const r = 14 + h() * 52, a = h() * S, b = h() * S * .72, q = x.createRadialGradient(a, b, r * .3, a, b, r), c = d.bokeh[i % 2], o = .1 + h() * .2; q.addColorStop(0, `rgba(${c},${o})`); q.addColorStop(.85, `rgba(${c},${o * 1.3})`); q.addColorStop(1, `rgba(${c},0)`); x.fillStyle = q; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); }
    if (nuit) for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(255,250,225,${.3 + h() * .7})`; x.beginPath(); x.arc(h() * S, h() * S * .7, .6 + h() * 1.8, 0, 7); x.fill(); }
  });
}
function mettreEnScene(g, o) {
  const d = DECORS[o.ambiance] || DECORS.boutique, h = hasard(77), or = laiton();
  // présentoir à gâteau et sol qui se fond dans le décor
  const cr = mat(d.plateau, { roughness: .3, clearcoat: .8, clearcoatRoughness: .15 });
  mesh(g, new THREE.CylinderGeometry(3.55, 3.45, .2, 96), cr, { p: [0, -.1, 0] }); mesh(g, new THREE.TorusGeometry(3.55, .05, 10, 120), or, { p: [0, -.03, 0], r: [PI / 2, 0, 0] });
  mesh(g, new THREE.LatheGeometry(new THREE.SplineCurve([[1.7, -1.15], [1.6, -1.05], [.75, -.85], [.6, -.6], [.95, -.3], [1.7, -.19]].map(a => new THREE.Vector2(...a))).getPoints(30), 60), cr);
  mesh(g, new THREE.CircleGeometry(13, 64), new THREE.MeshStandardMaterial({ color: d.sol, roughness: .85, transparent: true, alphaMap: toile(256, 256, x => { const q = x.createRadialGradient(128, 128, 20, 128, 128, 126); q.addColorStop(0, '#fff'); q.addColorStop(.35, '#bbb'); q.addColorStop(1, '#000'); x.fillStyle = q; x.fillRect(0, 0, 256, 256); }) }), { p: [0, -1.16, 0], r: [-PI / 2, 0, 0], ombre: false });
  const ballon = (c, x, y, z, s) => { mesh(g, new THREE.SphereGeometry(s, 32, 24), mat(c, { roughness: .12, clearcoat: 1 }), { p: [x, y, z], s: [.9, 1.08, .9] }); mesh(g, new THREE.ConeGeometry(.1 * s, .14 * s, 10), mat(c), { p: [x, y - s * 1.12, z] }); mesh(g, tube([V(x, y - s * 1.15, z), V(x + .15, y - s - 1.2, z), V(x * .9, -1.1, z)], .012, 24, false, 4), mat('#fff')); };
  if (o.ambiance === 'fete') { [['#f0607e', -3.5, 4.6, -2.6, .85], ['#F5C97A', -4.3, 3.3, -3, .75], ['#6E9BE8', -2.7, 5.7, -3.4, .72], ['#3FB58E', 3.6, 4.7, -2.6, .85], ['#ffffff', 4.4, 3.4, -3, .72], ['#b57bff', 2.8, 5.8, -3.4, .75]].forEach(a => ballon(...a)); }
  if (o.ambiance === 'noel') {
    const l = []; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; l.push(poser(sapin(h), { p: [cos(a) * 3.05, .06, sin(a) * 3.05], r: [0, -a - 1.35 + h() * .3, h() * .16], s: 1 })); } mesh(g, mergeGeometries(l), peint({ roughness: .8 }));
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .2, r = .17 + h() * .1; mesh(g, new THREE.SphereGeometry(r, 24, 18), i % 3 === 1 ? or : mat(i % 3 ? '#fff3e0' : '#c62828', { roughness: .12, clearcoat: 1, metalness: .2 }), { p: [cos(a) * 3.12, r + .05, sin(a) * 3.12] }); }
    for (const x of [-1, 1]) for (let k = 0; k < 3; k++) mesh(g, new THREE.ConeGeometry(1.15 - k * .28, 1.5, 9), mat(['#2f6b4a', '#357a54', '#3f8a60'][k], { flatShading: true, roughness: .9 }), { p: [x * 4.7, -.1 + k * .95, -3.6] });
  }
  if (o.ambiance === 'amour') { const c = coeurGeo(); [[-3.7, 4.3, -2.4, .55, '#e0405f'], [3.8, 4.7, -2.6, .62, '#f27c93'], [-4.4, 2.6, -3, .42, '#fff0f0'], [4.4, 2.8, -2.8, .4, '#e0405f'], [-2.9, 5.6, -3.2, .36, '#f9b3c0'], [2.9, 5.8, -3.2, .34, '#fff0f0']].forEach(([x, y, z, s, k]) => mesh(g, c.clone(), mat(k, { roughness: .15, clearcoat: 1 }), { p: [x, y, z], s, r: [0, x > 0 ? -.35 : .35, x * .05] })); }
  if (o.ambiance === 'nuit') { mesh(g, new THREE.SphereGeometry(.95, 32, 24), new THREE.MeshBasicMaterial({ color: '#fff2c8' }), { p: [4, 5.4, -4.5], ombre: false }); for (const [x, z] of [[-3.9, -1.6], [3.9, -1.6]]) { mesh(g, new THREE.CylinderGeometry(.42, .42, 1, 8, 1, true), new THREE.MeshPhysicalMaterial({ color: '#ffe3a0', emissive: '#ffb347', emissiveIntensity: .9, transparent: true, opacity: .75, side: THREE.DoubleSide }), { p: [x, -.5, z], ombre: false }); for (const y of [-1.05, .05]) mesh(g, new THREE.CylinderGeometry(.5, .5, .12, 8), or, { p: [x, y, z] }); mesh(g, new THREE.ConeGeometry(.48, .4, 8), or, { p: [x, .3, z] }); mesh(g, new THREE.TorusGeometry(.18, .03, 8, 20), or, { p: [x, .62, z] }); } }
}
function pluie(genre) { // particules légères
  const n = genre === 'or' ? 40 : 90, h = hasard(3), b = new THREE.BufferGeometry(), p = [], c = []; const tons = { neige: ['#fff'], or: ['#ffd98a', '#fff0c8'], coeur: ['#ff6f8d', '#fff', '#ffb3c1'], etoile: ['#fff3c4', '#cfc6ff'], confetti: ['#f0607e', '#F5C97A', '#3FB58E', '#6E9BE8', '#b57bff'] }[genre];
  for (let i = 0; i < n; i++) { p.push((h() - .5) * 11, h() * 8 - 1, (h() - .5) * 7 - 1); c.push(...new THREE.Color(tons[i % tons.length]).toArray()); }
  b.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); b.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  const t = toile(64, 64, x => { x.fillStyle = '#fff'; if (genre === 'coeur') coeur(x, 32, 32, 20); else if (genre === 'etoile') etoile(x, 32, 32, 28); else if (genre === 'confetti') { x.translate(32, 32); x.rotate(.6); x.fillRect(-16, -9, 32, 18); } else { const g = x.createRadialGradient(32, 32, 2, 32, 32, 30); g.addColorStop(0, '#fff'); g.addColorStop(.5, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); } });
  return new THREE.Points(b, new THREE.PointsMaterial({ map: t, vertexColors: true, size: { neige: .16, or: .12, coeur: .2, etoile: .16, confetti: .17 }[genre], transparent: true, depthWrite: false, opacity: .9 }));
}

/* ------------------------------------------------------------------ */
/* L’atelier                                                            */
/* ------------------------------------------------------------------ */
function vider(g) { g.traverse(k => { k.geometry?.dispose(); for (const m of [k.material].flat()) if (m) { m.map?.dispose(); m.alphaMap?.dispose(); m.dispose(); } k.dispose?.(); }); g.clear(); }

export function creerAtelier3D({ calme = false, onProduit } = {}) {
  const petit = matchMedia('(max-width: 900px)').matches;
  const rendu = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); // lève une erreur sans WebGL
  rendu.setPixelRatio(min(devicePixelRatio || 1, petit ? 1.6 : 2)); rendu.toneMapping = THREE.NeutralToneMapping; rendu.toneMappingExposure = 1;
  rendu.shadowMap.enabled = true; rendu.shadowMap.type = THREE.PCFSoftShadowMap; rendu.shadowMap.autoUpdate = false;
  const el = rendu.domElement; el.className = 'at-canvas'; el.tabIndex = 0; el.setAttribute('role', 'img');
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, .5, 60);
  const pm = new THREE.PMREMGenerator(rendu); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .62; pm.dispose();
  const soleil = new THREE.DirectionalLight('#fff', 2.1); soleil.position.set(-4.5, 9, 7.5); soleil.castShadow = true; soleil.shadow.mapSize.set(petit ? 1024 : 2048, petit ? 1024 : 2048); soleil.shadow.radius = 5; soleil.shadow.bias = -.0004; soleil.shadow.normalBias = .03;
  Object.assign(soleil.shadow.camera, { left: -6, right: 6, top: 7, bottom: -5, near: 1, far: 26 }); scene.add(soleil);
  const contre = new THREE.DirectionalLight('#ffd9b0', .9); contre.position.set(5, 5, -6); scene.add(contre);

  const decor = new THREE.Group(), contenant = new THREE.Group(), articles = new THREE.Group(), carte = new THREE.Group(); scene.add(decor, contenant, articles, carte);
  const ctl = new OrbitControls(cam, el); Object.assign(ctl, { enablePan: false, enableZoom: false, enableDamping: true, dampingFactor: .07, minPolarAngle: .85, maxPolarAngle: 1.52, autoRotateSpeed: .7 });
  el.style.touchAction = 'pan-y'; // sur téléphone : on tourne à l’horizontale, la page défile à la verticale
  let touche = 0, zoom = 1, vue = [2, 14], dist = 14, brillants = [], neige = null, cleC = '', cleD = '', cleM = null, opts = null, jeton = 0, actif = false, boucleId = 0, avant = 0, apparition = 1;
  ctl.addEventListener('start', () => { touche = performance.now(); }); ctl.addEventListener('end', () => { touche = performance.now(); });
  cam.position.set(1.7, 4.2, 14);

  const places = new Map(); // clé → { g, depart, but, t, d }
  function cible(i, g) {
    const [x, y, z, rz, s, rang] = PLACES[opts.type][i], k = s * min(1, 1.22 / g.userData.largeur) * min(1, 1.42 / g.userData.hauteur);
    const leve = opts.type === 'bocal' ? 0 : max(0, 1.12 - g.userData.hauteur * k) * .6; // les paquets bas sont rehaussés pour rester visibles
    return { p: V(x, y + leve, z), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-.1 - rang * .02, x * .1 + ((i * 37) % 7 - 3) * .025, rz + ((i * 53) % 9 - 4) * .014)), s: k };
  }
  function lancer(e, i, neuf) {
    e.but = cible(i, e.g); e.t = neuf ? -(e.retard || 0) : 0; e.d = neuf ? .85 : .6; e.neuf = neuf;
    e.depart = neuf ? { p: e.but.p.clone().add(V((i % 2 ? .6 : -.6), 3.2, .8)), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(.6, i, .5)), s: e.but.s * .3 } : { p: e.g.position.clone(), q: e.g.quaternion.clone(), s: e.g.scale.x };
    if (calme) e.t = 9; etape(e, 0);
  }
  function etape(e, dt) {
    if (e.fini && !dt) e.fini = false; e.t += dt; const u = min(1, max(0, e.t / e.d)), k = u === 1 ? 1 : e.neuf ? 1 + 2.2 * pow(u - 1, 3) + 1.2 * pow(u - 1, 2) : 1 - pow(1 - u, 3);
    e.g.visible = e.t >= 0; e.g.position.lerpVectors(e.depart.p, e.but.p, k); e.g.quaternion.slerpQuaternions(e.depart.q, e.but.q, min(1, k)); e.g.scale.setScalar(e.depart.s + (e.but.s - e.depart.s) * min(1, u * 1.6)); e.fini = u >= 1;
  }

  async function garnirArticles(items) {
    const moi = ++jeton, vus = {}, voulu = items.slice(0, PLACES[opts.type].length).map((it, i) => { const b = `${it.pid}|${it.saveur}`; vus[b] = (vus[b] || 0) + 1; return { it, i, cle: `${b}|${vus[b]}` }; });
    const cles = new Set(voulu.map(v => v.cle)); for (const [k, e] of places) if (!cles.has(k)) { articles.remove(e.g); places.delete(k); }
    let nouveaux = 0;
    for (const v of voulu) { const e = places.get(v.cle); if (e) lancer(e, v.i, false); }
    await Promise.all(voulu.filter(v => !places.has(v.cle)).map(async v => {
      const g = await creerPaquet(v.it, v.i).catch(() => null); if (!g || moi !== jeton || places.has(v.cle)) return;
      const e = { g, retard: nouveaux++ * .09 }; places.set(v.cle, e); articles.add(g); lancer(e, v.i, true);
    }));
    rendu.shadowMap.needsUpdate = true; reveiller();
  }

  function maj(o) { // ne reconstruit que ce qui a changé
    const premier = !opts, type = opts?.type; opts = o;
    const n = min(o.items.length, PLACES[o.type].length);
    const c = JSON.stringify([o.type, o.ruban, o.papier, o.motif, o.noeud, o.deco, o.ambiance, o.stickers && o.drapeaux.slice(0, 5), n]);
    if (c !== cleC) {
      cleC = c; vider(contenant); brillants = []; CONSTRUIRE[o.type](contenant, o);
      const [x, y, z, s] = REPERES[o.type].noeud, b = noeud(o.noeud, o.ruban); b.position.set(x, y, z + .08); b.scale.setScalar(s); contenant.add(b);
      const f = mat(nuance(o.papier, -.02), { flatShading: true, roughness: .9 }); // papier froissé qui soutient les rangs du fond
      if (o.type === 'bouquet') PLACES.bouquet.slice(0, n).forEach(([a, b2, d]) => mesh(contenant, tube([V(a * .1, 1.5, 0), V(a * .6, b2 - .5, d * .6), V(a, b2 + .25, d - .02)], .03, 10, false, 6), mat('#c79a5e')));
      else if (o.type !== 'bocal') PLACES[o.type].slice(0, n).filter(p => p[5]).forEach(([a, b2, d], i) => mesh(contenant, froisse(), f, { p: [a * .92, b2 - .32, d - .12], s: [.62, .5, .42], r: [0, i * 1.3, 0] }));
      garnir(contenant, o, brillants); if (type !== o.type && !premier && !calme) apparition = 0;
      rendu.shadowMap.needsUpdate = true;
    }
    if (o.ambiance !== cleD) {
      cleD = o.ambiance; vider(decor); scene.background?.dispose(); const d = DECORS[o.ambiance] || DECORS.boutique;
      scene.background = fondTex(d, o.ambiance === 'nuit'); cadrerFond(); soleil.color.set(d.lumiere); scene.environmentIntensity = o.ambiance === 'nuit' ? .5 : .62;
      mettreEnScene(decor, o); neige = pluie(d.pluie); decor.add(neige); rendu.shadowMap.needsUpdate = true;
    }
    if (o.message !== cleM) {
      cleM = o.message; vider(carte); const e = new THREE.Group();
      mesh(e, new RoundedBoxGeometry(1.5, .94, .035, 2, .015), [mat('#fff6e2'), mat('#fff6e2'), mat('#fff6e2'), mat('#fff6e2'), new THREE.MeshStandardMaterial({ map: etiquetteTex(o.message), roughness: .8 }), mat('#fff6e2')]);
      const b = noeud('classique', o.ruban); b.scale.setScalar(.2); b.position.set(-.56, .43, .04); e.add(b);
      e.position.set(1.95, .5, 2.35); e.rotation.set(-.2, .22, -.04); carte.add(e); rendu.shadowMap.needsUpdate = true;
    }
    carte.traverse(k => { if (k.material?.sheen) { k.material.color.set(o.ruban); k.material.sheenColor.copy(nuance(o.ruban, .22)); } });
    vue = REPERES[o.type].vue; if (premier) { ctl.target.set(0, vue[0], 0); dist = vue[1]; }
    el.setAttribute('aria-label', `Aperçu 3D : ${o.nom}, ${o.items.length} article${o.items.length > 1 ? 's' : ''}. Faites glisser pour tourner.`);
    garnirArticles(o.items); reveiller();
  }

  function image(dt) {
    let bouge = false; for (const e of places.values()) if (!e.fini) { etape(e, dt); bouge = true; }
    if (apparition < 1) { apparition = min(1, apparition + dt * 2.2); const k = 1 + 2 * pow(apparition - 1, 3) + pow(apparition - 1, 2); contenant.scale.set(1 + (1 - k) * .12, max(.05, k), 1 + (1 - k) * .12); bouge = true; }
    if (bouge) rendu.shadowMap.needsUpdate = true;
    const t = performance.now() / 1000;
    if (!calme) {
      brillants.forEach(b => { b.material.opacity = .78 + .22 * sin(t * 3.1); });
      if (neige) { const p = neige.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * (.18 + (i % 5) * .05); if (y < -1.1) y = 7; p.setY(i, y); p.setX(i, p.getX(i) + sin(t + i) * dt * .12); } p.needsUpdate = true; }
      ctl.autoRotate = performance.now() - touche > 3500; const az = ctl.getAzimuthalAngle(); if (az > .55) ctl.autoRotateSpeed = abs(ctl.autoRotateSpeed); if (az < -.55) ctl.autoRotateSpeed = -abs(ctl.autoRotateSpeed);
    }
    const k = calme ? 1 : min(1, dt * 4); ctl.target.y += (vue[0] - ctl.target.y) * k; dist += (vue[1] * zoom - dist) * k; ctl.minDistance = ctl.maxDistance = dist;
    ctl.update(dt); rendu.render(scene, cam);
  }
  function tour(t) { boucleId = 0; if (!actif || !el.isConnected) return; const dt = min(.05, (t - avant) / 1000 || .016); avant = t; if (!cache) image(dt); reveiller(); }
  function reveiller() { if (actif && !boucleId) boucleId = requestAnimationFrame(tour); }
  let cache = false; new IntersectionObserver(l => { cache = !l.at(-1).isIntersecting; }).observe(el);
  const cadrerFond = () => { const f = scene.background, a = cam.aspect; if (f) { f.repeat.set(min(1, a), min(1, 1 / a)); f.offset.set((1 - f.repeat.x) / 2, (1 - f.repeat.y) / 2); } };
  const taille = () => { const p = el.parentElement; if (!p?.clientWidth) return; rendu.setSize(p.clientWidth, p.clientHeight, false); cam.aspect = p.clientWidth / p.clientHeight; cam.updateProjectionMatrix(); cadrerFond(); };
  const ro = new ResizeObserver(taille);

  // Toucher un paquet : il saute et dit son nom
  const rayon = new THREE.Raycaster(); let bas = null;
  el.addEventListener('pointerdown', ev => { bas = [ev.clientX, ev.clientY]; });
  el.addEventListener('pointerup', ev => {
    if (!bas || Math.hypot(ev.clientX - bas[0], ev.clientY - bas[1]) > 6) return; const r = el.getBoundingClientRect();
    rayon.setFromCamera(new THREE.Vector2((ev.clientX - r.left) / r.width * 2 - 1, 1 - (ev.clientY - r.top) / r.height * 2), cam);
    let g = rayon.intersectObjects(articles.children, true)[0]?.object; while (g && g.parent !== articles) g = g.parent; if (!g) return;
    const e = [...places.values()].find(x => x.g === g); if (e && !calme) { e.depart = { p: e.but.p.clone().add(V(0, .7, .3)), q: e.but.q.clone(), s: e.but.s * 1.12 }; e.t = 0; e.d = .5; e.neuf = false; e.fini = false; }
    onProduit?.(g.userData);
  });
  el.addEventListener('keydown', ev => { const s = { ArrowLeft: -1, ArrowRight: 1 }[ev.key]; if (!s) return; ev.preventDefault(); tourner(s * .3); });
  function tourner(a) { touche = performance.now(); const o = cam.position.clone().sub(ctl.target).applyAxisAngle(V(0, 1, 0), a); cam.position.copy(ctl.target).add(o); cam.lookAt(ctl.target); }

  return {
    el, maj, tourner,
    zoomer(d) { zoom = min(1.15, max(.55, zoom - d * .15)); touche = performance.now(); },
    monter(parent) { if (el.parentElement !== parent) { ro.disconnect(); parent.append(el); ro.observe(parent); } taille(); actif = true; reveiller(); },
    arreter() { actif = false; },
    photo(S = 1600) { // image nette, indépendante de la taille à l’écran
      const pr = rendu.getPixelRatio(); rendu.setPixelRatio(1); rendu.setSize(S, S, false); cam.aspect = 1; cam.updateProjectionMatrix(); cadrerFond(); rendu.render(scene, cam); const u = el.toDataURL('image/png'); rendu.setPixelRatio(pr); taille(); rendu.render(scene, cam); return u;
    },
  };
}
