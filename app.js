import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { feature, mesh } from 'topojson-client';
import { geoEquirectangular, geoPath, geoGraticule10 } from 'd3-geo';
import { SELECTIONS, ESCALES, ZONE_INSOLITE, PANIERS } from './data.js';
import { Mascotte, svgGlou } from './mascotte.js';
import { ouvrirFilm, monterScene, svgDecor, EPISODES_FILM } from './film.js';
import { son, voix } from './audio.js';
import { creerBoutique, PRIX } from './boutique.js';

const $ = (s, r = document) => r.querySelector(s);
// « Animations réduites » : on garde la magie (apparitions, arcs) mais sans grands mouvements de caméra.
// Ajouter ?animations=1 à l’adresse force l’expérience complète.
const REDUIT = !new URLSearchParams(location.search).has('animations') && matchMedia('(prefers-reduced-motion: reduce)').matches;
const DEG = Math.PI / 180;
const UP = new THREE.Vector3(0, 1, 0);
const MAISON = ESCALES.find(e => e.id === 'quebec');
const TOUTES = [...ESCALES, ZONE_INSOLITE];
const PAR_ID = Object.fromEntries(TOUTES.map(e => [e.id, e]));
const VISITABLES = TOUTES.filter(e => !e.aVenir);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const large = () => innerWidth > 900;

function latLon(lat, lon, r = 1) {
  const phi = (90 - lat) * DEG, th = (lon + 180) * DEG;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
}
const easeInOut = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const easeOutBack = k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };

/* ------------------------------------------------------------------ */
/* Rendu                                                                */
/* ------------------------------------------------------------------ */
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true });
} catch (err) {
  $('#secours').hidden = false;
  $('#intro').hidden = true;
  throw err;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.setClearColor(0x140b1d);
renderer.outputColorSpace = THREE.SRGBColorSpace;
$('#scene').appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.01, 200);
camera.position.copy(latLon(MAISON.lat + 8, MAISON.lon, 11));
scene.add(camera);

const controls = new OrbitControls(camera, renderer.domElement);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.06, enablePan: false, minDistance: 1.5, maxDistance: 6, rotateSpeed: 0.45, zoomSpeed: 0.6, autoRotateSpeed: 0.3, enabled: false });

scene.add(new THREE.AmbientLight(0xfff1dc, 1.1));
const soleil = new THREE.DirectionalLight(0xffe2b0, 1.9);
soleil.position.set(-2.5, 2, 4);
camera.add(soleil);

/* Textures générées */
function texteurCanvas(w, h, dessin) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  dessin(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const texLueur = texteurCanvas(128, 128, (x, w) => {
  const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, w, w);
});
const texPoint = texteurCanvas(64, 64, (x, w) => {
  const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.4, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, w, w);
});
function texBonbon(couleur, couleur2 = '#fefaf4') {
  return texteurCanvas(256, 128, (x, w, h) => {
    x.fillStyle = couleur2; x.fillRect(0, 0, w, h);
    x.fillStyle = couleur;
    for (let i = -128; i < w + 128; i += 32) {
      x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 15, 0); x.lineTo(i + 15 + 64, h); x.lineTo(i + 64, h); x.closePath(); x.fill();
    }
  });
}
const texArcEnCiel = texteurCanvas(256, 128, (x, w, h) => {
  const cs = ['#F0607E', '#F5C97A', '#3FB58E', '#6E9BE8', '#B57BFF', '#E8843A'];
  for (let i = 0; i < 12; i++) { x.fillStyle = cs[i % cs.length]; x.fillRect(0, i * h / 12, w, h / 12 + 1); }
});

/* ------------------------------------------------------------------ */
/* Globe                                                                */
/* ------------------------------------------------------------------ */
const TW = 4096, TH = 2048;
const carte = document.createElement('canvas'); carte.width = TW; carte.height = TH;
const cx = carte.getContext('2d');
const texCarte = new THREE.CanvasTexture(carte);
texCarte.colorSpace = THREE.SRGBColorSpace;
texCarte.anisotropy = renderer.capabilities.getMaxAnisotropy();
const projection = geoEquirectangular().scale(TW / (2 * Math.PI)).translate([TW / 2, TH / 2]);
const trace = geoPath(projection, cx);
const pays = new Map();

function peindreOcean() {
  const g = cx.createLinearGradient(0, 0, 0, TH);
  g.addColorStop(0, '#1c0f2b'); g.addColorStop(.5, '#2e1942'); g.addColorStop(1, '#1c0f2b');
  cx.fillStyle = g; cx.fillRect(0, 0, TW, TH);
  // poussière de sucre dans l’océan
  for (let i = 0; i < 2600; i++) {
    cx.fillStyle = `rgba(245,201,122,${Math.random() * .22})`;
    cx.beginPath(); cx.arc(Math.random() * TW, Math.random() * TH, Math.random() * 2.4, 0, 7); cx.fill();
  }
  cx.beginPath(); trace(geoGraticule10()); cx.strokeStyle = 'rgba(245,201,122,.14)'; cx.lineWidth = 1.6; cx.stroke();
}
function peindreTerres(topo) {
  const terres = feature(topo, topo.objects.land);
  cx.save(); cx.shadowColor = 'rgba(245,201,122,.35)'; cx.shadowBlur = 24;
  cx.beginPath(); trace(terres); cx.fillStyle = '#b48c5c'; cx.fill(); cx.restore();
  cx.beginPath(); trace(mesh(topo, topo.objects.countries, (a, b) => a !== b));
  cx.strokeStyle = 'rgba(74,36,17,.35)'; cx.lineWidth = 1.4; cx.stroke();
  for (const f of feature(topo, topo.objects.countries).features) pays.set(String(f.id).padStart(3, '0'), f);
}
function illuminerPays(iso, couleur, attenue = false) {
  const f = pays.get(iso); if (!f) return;
  cx.save(); cx.globalAlpha = attenue ? .45 : 1; cx.shadowColor = couleur; cx.shadowBlur = 36;
  cx.beginPath(); trace(f); cx.fillStyle = couleur; cx.fill(); cx.restore();
  cx.beginPath(); trace(f); cx.lineWidth = 2.4; cx.strokeStyle = attenue ? 'rgba(254,250,244,.45)' : 'rgba(254,250,244,.9)'; cx.stroke();
  texCarte.needsUpdate = true;
}
peindreOcean();

// Ombrage maison : couleurs fidèles à la carte, lumière douce venue de la caméra, liseré doré.
const globe = new THREE.Mesh(
  new THREE.SphereGeometry(1, 128, 96),
  new THREE.ShaderMaterial({
    uniforms: { map: { value: texCarte } },
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv = uv; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){
        vec3 tex = texture2D(map, vUv).rgb;
        vec3 L = normalize(vec3(-0.45, 0.4, 0.8));
        float diff = max(dot(vN, L), 0.0);
        float rim = pow(1.0 - max(dot(vN, vV), 0.0), 3.0);
        vec3 col = tex * (0.5 + 0.75 * diff) + vec3(0.96, 0.62, 0.3) * rim * 0.4;
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  })
);
scene.add(globe);

const atmosphere = new THREE.Mesh(
  new THREE.SphereGeometry(1.14, 64, 48),
  new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    uniforms: { c: { value: new THREE.Color('#f5a95a') }, f: { value: .55 } },
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 c; uniform float f; varying vec3 vN; void main(){ float i = pow(max(0.0, 0.74 - dot(vN, vec3(0.0, 0.0, 1.0))), 3.0) * f; gl_FragColor = vec4(c * i, 1.0); }',
  })
);
scene.add(atmosphere);

/* Ciel étoilé couleur bonbon */
{
  const n = 2200, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  const pal = ['#F5C97A', '#FEFAF4', '#F0607E', '#6E9BE8', '#B57BFF', '#3FB58E'].map(c => new THREE.Color(c));
  for (let i = 0; i < n; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(25 + Math.random() * 40);
    pos.set([v.x, v.y, v.z], i * 3);
    const c = pal[Math.random() < .6 ? 0 + (Math.random() < .5 ? 1 : 0) : Math.floor(Math.random() * pal.length)];
    col.set([c.r, c.g, c.b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  var etoiles = new THREE.Points(g, new THREE.PointsMaterial({ size: .28, map: texPoint, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(etoiles);
}
/* Poussière dorée autour du globe */
let poussiere;
{
  const n = 420, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(1.25 + Math.random() * 1.8); pos.set([v.x, v.y, v.z], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  poussiere = new THREE.Points(g, new THREE.PointsMaterial({ size: .022, map: texPoint, color: '#F5C97A', transparent: true, opacity: .75, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(poussiere);
}

/* Bonbons emballés qui flottent */
const bonbonsFlottants = [];
{
  const cs = ['#F0607E', '#F5C97A', '#6E9BE8', '#3FB58E', '#B57BFF', '#E8843A'];
  for (let i = 0; i < 11; i++) {
    const c = cs[i % cs.length];
    const mat = new THREE.MeshStandardMaterial({ map: texBonbon(c), roughness: .3, metalness: .1 });
    const matPapier = new THREE.MeshStandardMaterial({ color: c, roughness: .4, metalness: .2 });
    const g = new THREE.Group();
    const corps = new THREE.Mesh(new THREE.SphereGeometry(.045, 24, 16), mat); corps.scale.set(1.35, 1, 1);
    const b1 = new THREE.Mesh(new THREE.ConeGeometry(.03, .045, 12), matPapier); b1.rotation.z = Math.PI / 2; b1.position.x = .075;
    const b2 = b1.clone(); b2.rotation.z = -Math.PI / 2; b2.position.x = -.075;
    g.add(corps, b1, b2);
    const axe = new THREE.Vector3().randomDirection();
    bonbonsFlottants.push({ g, axe, depart: new THREE.Vector3().randomDirection().projectOnPlane(axe).normalize(), r: 1.55 + Math.random() * 1.1, v: .04 + Math.random() * .06, a: Math.random() * 6.28, spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()) });
    g.visible = false;
    scene.add(g);
  }
}

/* ------------------------------------------------------------------ */
/* Sucettes (une par escale), arcs et comète                           */
/* ------------------------------------------------------------------ */
const sucettes = [];
function creerSucette(e) {
  const maison = e.id === 'quebec';
  const couleur = e.aVenir ? '#e6d6bf' : SELECTIONS[e.selection].couleur;
  const g = new THREE.Group();
  const surf = latLon(e.lat, e.lon, 1);
  g.position.copy(surf);
  g.quaternion.setFromUnitVectors(UP, surf.clone().normalize());
  const h = maison ? .13 : .1;
  const baton = new THREE.Mesh(new THREE.CylinderGeometry(.0045, .0045, h, 8), new THREE.MeshStandardMaterial({ color: '#fefaf4', roughness: .5 }));
  baton.position.y = h / 2;
  const tete = new THREE.Mesh(
    new THREE.SphereGeometry(maison ? .036 : .028, 32, 20),
    new THREE.MeshStandardMaterial({ map: texBonbon(couleur), roughness: .3, metalness: .05, emissive: new THREE.Color(couleur), emissiveIntensity: .18, transparent: !!e.aVenir, opacity: e.aVenir ? .6 : 1 })
  );
  tete.position.y = h; tete.rotation.z = .4;
  const lueur = new THREE.Sprite(new THREE.SpriteMaterial({ map: texLueur, color: couleur, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: e.aVenir ? .3 : .75 }));
  lueur.scale.setScalar(maison ? .22 : .16); lueur.position.y = h;
  const anneau = new THREE.Mesh(new THREE.RingGeometry(.03, .037, 48), new THREE.MeshBasicMaterial({ color: couleur, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
  anneau.rotation.x = -Math.PI / 2; anneau.position.y = .003;
  const cible = new THREE.Mesh(new THREE.SphereGeometry(.075, 8, 6), new THREE.MeshBasicMaterial({ visible: false }));
  cible.position.y = h * .85; cible.userData.id = e.id;
  g.add(baton, tete, lueur, anneau, cible);
  g.scale.setScalar(.0001); g.visible = false;
  scene.add(g);

  const etiquette = document.createElement('button');
  etiquette.className = 'etiquette-pays'; etiquette.tabIndex = -1;
  etiquette.style.setProperty('--c', couleur);
  etiquette.textContent = `${e.drapeau} ${e.pays}${e.aVenir ? ' · bientôt' : ''}`;
  etiquette.addEventListener('click', () => ouvrirEscale(e.id));
  $('#labels').appendChild(etiquette);

  const s = { e, g, tete, lueur, anneau, cible, h, couleur, phase: Math.random() * 6.28, revele: false, etiquette, montrerJusqua: 0 };
  sucettes.push(s);
  return s;
}

const arcs = [];
function creerArc(e) {
  const a = latLon(MAISON.lat, MAISON.lon, 1.004), b = latLon(e.lat, e.lon, 1.004);
  const d = a.distanceTo(b), haut = 1 + d * .36;
  const c1 = a.clone().lerp(b, .25).normalize().multiplyScalar(haut);
  const c2 = a.clone().lerp(b, .75).normalize().multiplyScalar(haut);
  const courbe = new THREE.CubicBezierCurve3(a, c1, c2, b);
  const geo = new THREE.TubeGeometry(courbe, 90, .0026, 6, false);
  const total = geo.index.count; geo.setDrawRange(0, 0);
  const couleur = SELECTIONS[e.selection].couleur;
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: couleur, transparent: true, opacity: .6, depthWrite: false, blending: THREE.AdditiveBlending }));
  const voyageur = new THREE.Sprite(new THREE.SpriteMaterial({ map: texLueur, color: couleur, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  voyageur.scale.setScalar(.06); voyageur.visible = false;
  scene.add(m, voyageur);
  const arc = { e, m, geo, total, courbe, voyageur, t: Math.random(), vitesse: .12 / Math.max(.5, d) };
  arcs.push(arc);
  return arc;
}

/* La comète de la Zone Insolite */
const comete = new THREE.Group();
const cometeBoule = new THREE.Mesh(new THREE.SphereGeometry(.055, 32, 20), new THREE.MeshStandardMaterial({ map: texArcEnCiel, roughness: .25, emissive: '#B57BFF', emissiveIntensity: .25 }));
const cometeLueur = new THREE.Sprite(new THREE.SpriteMaterial({ map: texLueur, color: '#B57BFF', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
cometeLueur.scale.setScalar(.32);
const cometeCible = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 6), new THREE.MeshBasicMaterial({ visible: false }));
cometeCible.userData.id = 'insolite';
comete.add(cometeBoule, cometeLueur, cometeCible);
comete.visible = false; comete.scale.setScalar(.0001);
scene.add(comete);
const N_TRAINEE = 70;
const traineePos = new Float32Array(N_TRAINEE * 3);
const traineeGeo = new THREE.BufferGeometry(); traineeGeo.setAttribute('position', new THREE.BufferAttribute(traineePos, 3));
const trainee = new THREE.Points(traineeGeo, new THREE.PointsMaterial({ size: .035, map: texPoint, color: '#d7b8ff', transparent: true, opacity: .8, depthWrite: false, blending: THREE.AdditiveBlending }));
trainee.visible = false; scene.add(trainee);
const etiquetteComete = document.createElement('button');
etiquetteComete.className = 'etiquette-pays'; etiquetteComete.tabIndex = -1;
etiquetteComete.style.setProperty('--c', '#B57BFF');
etiquetteComete.textContent = '🌠 Zone Insolite';
etiquetteComete.addEventListener('click', () => ouvrirEscale('insolite'));
$('#labels').appendChild(etiquetteComete);
let angleComete = 2.2, cometeRevelee = false, cometeEnPause = false;
const inclinaison = new THREE.Euler(.45, 0, .25);
function positionComete(a) { return new THREE.Vector3(Math.cos(a) * 1.62, Math.sin(a * 2) * .08, Math.sin(a) * 1.62).applyEuler(inclinaison); }

/* Éclats d’étincelles */
const eclats = [];
function eclat(pos, couleur, n = 40) {
  const p = new Float32Array(n * 3), v = [];
  for (let i = 0; i < n; i++) { p.set([pos.x, pos.y, pos.z], i * 3); v.push(new THREE.Vector3().randomDirection().multiplyScalar(.15 + Math.random() * .45)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ size: .03, map: texPoint, color: couleur, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(pts); eclats.push({ pts, v, t: 0 });
}

/* Animations ponctuelles */
const tweens = [];
function tween(duree, f) {
  return new Promise(res => {
    if (duree <= 0) { f(1); res(); return; }
    tweens.push({ t0: performance.now(), duree, f, res });
  });
}

function reveler(s, { silence = false } = {}) {
  if (s.revele) return;
  s.revele = true; s.g.visible = true;
  for (const iso of s.e.iso || []) illuminerPays(iso, s.couleur, s.e.aVenir);
  if (!silence) {
    s.montrerJusqua = performance.now() + 2600;
    eclat(s.g.localToWorld(new THREE.Vector3(0, s.h, 0)), s.couleur);
  }
  tween(silence ? 0 : 900, k => s.g.scale.setScalar(Math.max(.0001, easeOutBack(k))));
}
function revelerArc(arc, duree = 900) {
  arc.voyageur.visible = true;
  return tween(duree, k => arc.geo.setDrawRange(0, Math.floor(arc.total * easeInOut(k) / 3) * 3));
}
function revelerComete(silence = false) {
  cometeRevelee = true; comete.visible = true; trainee.visible = true;
  for (let i = 0; i < N_TRAINEE; i++) traineePos.set(positionComete(angleComete).toArray(), i * 3);
  if (!silence) eclat(positionComete(angleComete), '#B57BFF', 60);
  tween(silence ? 0 : 900, k => comete.scale.setScalar(Math.max(.0001, easeOutBack(k))));
}

/* ------------------------------------------------------------------ */
/* Caméra                                                               */
/* ------------------------------------------------------------------ */
let vol = null;
function volerVers(dir, distance = 2.4, duree = 1700, bosse = .5) {
  return new Promise(res => {
    const de = camera.position.clone().normalize(), vers = dir.clone().normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(de, vers);
    vol = { t0: performance.now(), duree: REDUIT ? Math.min(duree, 700) : duree, de, q, d0: camera.position.length(), d1: distance, bosse: REDUIT ? 0 : bosse, res };
    controls.enabled = false; controls.autoRotate = false;
  });
}
function majVol(now) {
  if (!vol) return;
  const k = Math.min(1, (now - vol.t0) / vol.duree), e = easeInOut(k);
  const qk = new THREE.Quaternion().slerp(vol.q, e);
  const d = THREE.MathUtils.lerp(vol.d0, vol.d1, e) + Math.sin(e * Math.PI) * vol.bosse;
  camera.position.copy(vol.de.clone().applyQuaternion(qk).multiplyScalar(d));
  camera.lookAt(0, 0, 0);
  if (k >= 1) { const r = vol.res; vol = null; if (interfacePrete) controls.enabled = true; r(); }
}

/* Décalage de vue pour laisser la place au panneau */
let decalX = 0, decalY = 0;
function majDecalage(dt) {
  const ouvert = panneauOuvert;
  const cibleX = ouvert && large() ? Math.min(460, innerWidth * .38) / 2 : 0;
  const cibleY = ouvert && !large() ? innerHeight * .26 : 0;
  const k = Math.min(1, dt * 4);
  decalX += (cibleX - decalX) * k; decalY += (cibleY - decalY) * k;
  if (Math.abs(decalX) > .5 || Math.abs(decalY) > .5) camera.setViewOffset(innerWidth, innerHeight, decalX, decalY, innerWidth, innerHeight);
  else if (camera.view?.enabled) camera.clearViewOffset();
}

/* ------------------------------------------------------------------ */
/* Interaction                                                          */
/* ------------------------------------------------------------------ */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let survol = null, active = null;
function viser(x, y) {
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const cibles = [globe, ...sucettes.filter(s => s.revele).map(s => s.cible)];
  if (cometeRevelee) cibles.push(cometeCible);
  const h = ray.intersectObjects(cibles, false)[0];
  return h?.object.userData.id || null;
}
let depart = null;
renderer.domElement.addEventListener('pointerdown', ev => { depart = { x: ev.clientX, y: ev.clientY }; arreterGuide(); });
renderer.domElement.addEventListener('pointermove', ev => {
  if (!interfacePrete) return;
  survol = viser(ev.clientX, ev.clientY);
  renderer.domElement.style.cursor = survol ? 'pointer' : 'grab';
});
renderer.domElement.addEventListener('pointerup', ev => {
  if (!depart || !interfacePrete) return;
  const bouge = Math.hypot(ev.clientX - depart.x, ev.clientY - depart.y); depart = null;
  if (bouge > 6) return;
  const id = viser(ev.clientX, ev.clientY);
  if (id) ouvrirEscale(id);
});
controls.addEventListener('start', () => { controls.autoRotate = false; clearTimeout(reprise); });
controls.addEventListener('end', () => { clearTimeout(reprise); reprise = setTimeout(() => { if (!panneauOuvert && !REDUIT) controls.autoRotate = true; }, 6000); });
let reprise;

/* ------------------------------------------------------------------ */
/* Panneau d’histoire                                                   */
/* ------------------------------------------------------------------ */
const panneau = $('#panneau'), contenu = $('#panneau-contenu');
let panneauOuvert = false;
const echap = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function carteProduit(p, i, e) {
  const visuel = p.img ? `<img src="${p.img}" alt="${echap(p.nom)} de ${echap(p.marque)}" loading="lazy">` : `<span aria-hidden="true">${p.emoji || '🍬'}</span>`;
  const max = 7, puces = p.saveurs.slice(0, max).map(s => `<span>${echap(s)}</span>`).join('') + (p.saveurs.length > max ? `<span>+${p.saveurs.length - max} saveurs</span>` : '');
  return `<li class="produit" style="animation-delay:${.15 + i * .08}s">
    <div class="visuel">${visuel}</div>
    <div><span class="marque-p">${echap(p.marque)}</span><strong>${echap(p.nom)}</strong>
    ${p.desc ? `<p class="desc">${echap(p.desc)}</p>` : ''}
    <div class="puces">${puces}</div>
    ${p.format ? `<div class="format">Format : ${echap(p.format)}</div>` : ''}
    <div class="p-achat"><strong>${(PRIX[p.nom] ?? 4.99).toLocaleString('fr-CA', { style: 'currency', currency: 'CAD' })}</strong><button class="bq-ajouter" data-ajouter="${e.id}-${i}">＋ Ajouter au panier</button></div></div></li>`;
}

function ouvrirEscale(id, { voler = true } = {}) {
  const e = PAR_ID[id]; if (!e) return;
  const sel = SELECTIONS[e.selection];
  active = id;
  panneau.style.setProperty('--c', sel.couleur);
  contenu.innerHTML = `
    <div class="carte-postale">
      <div class="cp-scene"></div>
      <button class="cp-play" data-film><span class="cp-rond">▶</span><span>Regarder le film de l’escale</span></button>
      <div class="cp-episodes">${EPISODES_FILM.slice(0, 7).map(c => `<button data-film-ep="${c.id}" title="${echap(c.nom)}" aria-label="Épisode : ${echap(c.nom)}">${c.icone}</button>`).join('')}</div>
    </div>
    <div class="tampon" aria-hidden="true"><span>Escale<br>tamponnée</span></div>
    <p class="eyebrow"><span class="point"></span>${echap(sel.nom)}</p>
    <h2><span aria-hidden="true">${e.drapeau}</span> ${echap(e.pays)}</h2>
    <p class="ville">${echap(e.ville)}</p>
    <h3 class="titre">${echap(e.titre)}</h3>
    <div class="histoire">${e.histoire.map(p => `<p>${echap(p)}</p>`).join('')}</div>
    <aside class="saviez"><strong>Le saviez-vous ?</strong>${echap(e.saviezVous)}</aside>
    ${e.produits.length
      ? `<h4>Dans nos valises</h4><ul class="produits">${e.produits.map((p, i) => carteProduit(p, i, e)).join('')}</ul>`
      : `<div class="bientot-boite">✈️ Escale en préparation — bientôt en boutique</div>`}
    <div class="cta-panneau">
      ${e.produits.length ? `<button class="btn btn-or" data-boutique-pays="${e.id}">🛍️ Tous les produits : ${echap(e.pays)}</button>` : ''}
      ${e.aVenir ? '' : `<button class="btn btn-choco" data-bq-page="atelier">🎁 Composer un panier cadeau</button>`}
      <button class="btn btn-choco" data-suivante>Escale suivante →</button>
    </div>`;
  contenu.scrollTop = 0; panneau.scrollTop = 0;
  sceneCarte?.stop();
  sceneCarte = monterScene(contenu.querySelector('.cp-scene'), e, { densite: .55 });
  panneau.classList.add('ouvert'); panneau.setAttribute('aria-hidden', 'false');
  panneauOuvert = true;
  document.body.classList.add('panneau-ouvert');
  if (innerWidth < 1280 && !$('#escales').hidden) basculerEscales(false);
  controls.autoRotate = false;

  // tampon du passeport
  const tamponEl = contenu.querySelector('.tampon');
  let nouveau = false;
  if (!e.aVenir) {
    nouveau = tamponner(id);
    void tamponEl.offsetWidth;
    tamponEl.classList.add(nouveau ? 'frappe' : 'deja');
  }
  reagirGlou(e, nouveau);

  document.querySelectorAll('.escale-btn').forEach(b => b.classList.toggle('actif', b.dataset.id === id));
  history.replaceState(null, '', '#' + id);

  if (voler) {
    if (id === 'insolite') {
      cometeEnPause = true;
      volerVers(positionComete(angleComete), large() ? 3.5 : 3.9, 1600, .4);
    } else {
      cometeEnPause = false;
      volerVers(latLon(e.lat, e.lon), large() ? 2.55 : 2.9, 1700, .45);
    }
  }
}
function fermerPanneau() {
  panneau.classList.remove('ouvert'); panneau.setAttribute('aria-hidden', 'true');
  panneauOuvert = false; active = null; cometeEnPause = false;
  document.body.classList.remove('panneau-ouvert');
  document.querySelectorAll('.escale-btn').forEach(b => b.classList.remove('actif'));
  history.replaceState(null, '', location.pathname + location.search);
  arreterGuide();
}
function escaleSuivante() {
  const i = VISITABLES.findIndex(e => e.id === active);
  ouvrirEscale(VISITABLES[(i + 1) % VISITABLES.length].id);
}
let sceneCarte = null;
panneau.addEventListener('click', ev => {
  if (ev.target.closest('[data-fermer-panneau]')) fermerPanneau();
  const ep = ev.target.closest('[data-film-ep]');
  if (ep && active) { lancerFilm(active, { depart: ep.dataset.filmEp }); return; }
  if (ev.target.closest('[data-film]') && active) lancerFilm(active);
  const visuel = ev.target.closest('.produit .visuel');
  if (visuel) {
    visuel.classList.remove('croque'); void visuel.offsetWidth; visuel.classList.add('croque');
    glou.manger();
    const nom = visuel.closest('.produit').querySelector('strong').textContent;
    glou.dire(['Miam !', 'Crounch !', 'Encore !', 'Délicieux !'][Math.floor(Math.random() * 4)] + ` ${nom}, c’est un de mes préférés.`, { humeur: null });
  }
  if (ev.target.closest('[data-suivante]')) { arreterGuide(); escaleSuivante(); }
});
addEventListener('keydown', ev => { if (ev.key === 'Escape' && panneauOuvert && !filmOuvert && !document.querySelector('dialog[open]')) fermerPanneau(); });

/* ------------------------------------------------------------------ */
/* Passeport (localStorage)                                             */
/* ------------------------------------------------------------------ */
const CLE = 'ptit-glouton-passeport';
let visites = new Set();
try { visites = new Set(JSON.parse(localStorage.getItem(CLE) || '[]')); } catch { /* stockage indisponible */ }
function tamponner(id) {
  if (visites.has(id)) return false;
  visites.add(id);
  try { localStorage.setItem(CLE, JSON.stringify([...visites])); } catch { /* ignoré */ }
  majCompteur(true); majListe();
  return true;
}
function majCompteur(bump = false) {
  const c = $('.compteur');
  c.textContent = `${VISITABLES.filter(e => visites.has(e.id)).length}/${VISITABLES.length}`;
  if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
}
function rendrePasseport() {
  const n = VISITABLES.filter(e => visites.has(e.id)).length;
  $('#passeport-titre').textContent = n === VISITABLES.length ? 'Tour du monde accompli ! 🎉' : `${n} escale${n > 1 ? 's' : ''} sur ${VISITABLES.length}`;
  $('#passeport-contenu').innerHTML = `
    <div class="barre"><span style="width:${(n / VISITABLES.length) * 100}%"></span></div>
    <p>${n === 0 ? 'Votre passeport est encore vierge : touchez une sucette sur le globe pour obtenir votre premier tampon.'
      : n === VISITABLES.length ? 'Vous avez goûté le monde entier — du moins en histoires. Le panier « Tour du monde » vous attend en boutique.'
      : 'Chaque escale visitée laisse un tampon. Vos escales préférées peuvent devenir un panier cadeau sur mesure.'}</p>
    <div class="tampons">${VISITABLES.map(e => `<button class="case-tampon ${visites.has(e.id) ? 'ok' : ''}" style="--c:${SELECTIONS[e.selection].couleur}" data-escale="${e.id}"><span><span class="d">${e.drapeau}</span>${echap(e.pays)}</span></button>`).join('')}</div>
    ${n ? '<p style="margin-top:1.4em"><button class="btn btn-or" data-chapitre="paniers">🎁 Transformer mon itinéraire en panier</button></p>' : ''}`;
}

/* ------------------------------------------------------------------ */
/* Chapitres                                                            */
/* ------------------------------------------------------------------ */
function rendrePaniers() {
  $('#liste-paniers').innerHTML = PANIERS.map(p => `<div class="panier"><div class="emoji" aria-hidden="true">${p.emoji}</div><h4>${p.nom}</h4><p class="prix">${p.prix}</p><p>${p.texte}</p></div>`).join('');
  const choisis = VISITABLES.filter(e => visites.has(e.id));
  $('#itineraire-contenu').innerHTML = choisis.length
    ? `<p>Les escales de votre passeport :</p><div class="chips">${choisis.map(e => `<span>${e.drapeau} ${echap(e.pays)}</span>`).join('')}</div>
       <p>Présentez cet itinéraire en boutique : on compose votre panier avec vous, selon votre budget.</p>
       <button class="btn btn-choco" data-copier>📋 Copier mon itinéraire</button> <span class="copie-ok" role="status"></span>`
    : `<p>Explorez le globe : chaque pays visité s’ajoute à votre passeport, et devient une idée de panier.</p>`;
}
function ouvrirChapitre(nom) {
  document.querySelectorAll('dialog[open]').forEach(d => d.close());
  if (nom === 'paniers') rendrePaniers();
  if (nom === 'passeport') rendrePasseport();
  if (nom === 'cinema') rendreCinema();
  const d = nom === 'passeport' ? $('#passeport') : $('#chapitre-' + nom);
  d.showModal(); d.scrollTop = 0;
  arreterGuide();
}
document.addEventListener('click', ev => {
  const ch = ev.target.closest('[data-chapitre]');
  if (ch) { ouvrirChapitre(ch.dataset.chapitre); return; }
  if (ev.target.closest('[data-fermer-dialog]')) ev.target.closest('dialog').close();
  const t = ev.target.closest('[data-escale]');
  if (t) { t.closest('dialog')?.close(); ouvrirEscale(t.dataset.escale); }
  if (ev.target.closest('[data-copier]')) {
    const choisis = VISITABLES.filter(e => visites.has(e.id)).map(e => e.pays).join(', ');
    navigator.clipboard?.writeText(`Mon itinéraire gourmand au P’tit Glouton : ${choisis}`).then(() => { $('.copie-ok').textContent = 'Copié !'; }, () => { $('.copie-ok').textContent = choisis; });
  }
  if (ev.target.closest('[data-home]')) { ev.preventDefault(); fermerPanneau(); volerVers(latLon(MAISON.lat, MAISON.lon), 3.2, 1600); }
});
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', ev => { if (ev.target === d) d.close(); }));

/* Liste des escales */
function majListe() {
  const ordre = ['quebec', 'asie', 'europe', 'ameriques', 'afrique', 'insolite'];
  $('#escales').innerHTML = ordre.map(k => {
    const liste = TOUTES.filter(e => e.selection === k);
    return `<h3 style="--c:${SELECTIONS[k].couleur}">${echap(SELECTIONS[k].nom)}</h3>` + liste.map(e =>
      `<button class="escale-btn ${active === e.id ? 'actif' : ''}" data-escale="${e.id}" data-id="${e.id}"><span class="drapeau" aria-hidden="true">${e.drapeau}</span>${echap(e.pays)}${e.aVenir ? '<span class="bientot">bientôt</span>' : visites.has(e.id) ? '<span class="visite" aria-label="visitée">✦</span>' : ''}</button>`).join('');
  }).join('');
}
const btnEscales = $('[data-toggle-escales]');
function basculerEscales(ouvrir = $('#escales').hidden) {
  $('#escales').hidden = !ouvrir; btnEscales.setAttribute('aria-expanded', String(ouvrir));
}
btnEscales.addEventListener('click', () => basculerEscales());
$('#escales').addEventListener('click', ev => { if (ev.target.closest('[data-escale]') && !large()) basculerEscales(false); });
$('#btn-passeport').addEventListener('click', () => ouvrirChapitre('passeport'));

/* Voyage guidé */
let guide = null;
const btnGuide = $('#btn-guide');
function demarrerGuide() {
  btnGuide.textContent = '⏸ Arrêter le voyage'; btnGuide.setAttribute('aria-pressed', 'true');
  const suivant = () => {
    const i = VISITABLES.findIndex(e => e.id === active);
    ouvrirEscale(VISITABLES[(i + 1) % VISITABLES.length].id);
    guide = setTimeout(suivant, 11000);
  };
  suivant();
}
function arreterGuide() {
  if (!guide) return;
  clearTimeout(guide); guide = null;
  btnGuide.textContent = '▶ Voyage guidé'; btnGuide.setAttribute('aria-pressed', 'false');
}
btnGuide.addEventListener('click', () => guide ? arreterGuide() : demarrerGuide());

/* ------------------------------------------------------------------ */
/* Étiquettes HTML suivant les sucettes                                 */
/* ------------------------------------------------------------------ */
const tmp = new THREE.Vector3(), dirCam = new THREE.Vector3();
function placerEtiquette(el, monde, visible, actif) {
  tmp.copy(monde).project(camera);
  const x = (tmp.x + 1) / 2 * innerWidth, y = (1 - tmp.y) / 2 * innerHeight;
  el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -150%)`;
  el.classList.toggle('visible', visible);
  el.classList.toggle('actif', actif);
  el.style.pointerEvents = visible ? 'auto' : 'none';
}
function majEtiquettes(now) {
  dirCam.copy(camera.position).normalize();
  const proche = camera.position.length() < 2.6;
  for (const s of sucettes) {
    const m = s.g.localToWorld(tmp.set(0, s.h + .03, 0)).clone();
    const face = m.clone().normalize().dot(dirCam) > .35;
    const vis = s.revele && face && interfacePrete !== null && (survol === s.e.id || active === s.e.id || proche || now < s.montrerJusqua);
    placerEtiquette(s.etiquette, m, vis, active === s.e.id);
  }
  const pc = comete.position.clone().add(new THREE.Vector3(0, .1, 0));
  const cache = pc.clone().normalize().dot(dirCam) < -.2 && pc.length() < 1.8;
  placerEtiquette(etiquetteComete, pc, cometeRevelee && !cache && (survol === 'insolite' || active === 'insolite' || proche), active === 'insolite');
}

/* ------------------------------------------------------------------ */
/* Boucle                                                               */
/* ------------------------------------------------------------------ */
let dernier = performance.now();
function boucle(now) {
  const dt = Math.min(.05, (now - dernier) / 1000); dernier = now;

  for (let i = tweens.length - 1; i >= 0; i--) {
    const t = tweens[i], k = Math.min(1, (now - t.t0) / t.duree);
    t.f(k); if (k >= 1) { tweens.splice(i, 1); t.res(); }
  }
  majVol(now);
  majDecalage(dt);
  if (!vol) controls.update();

  const tsec = now / 1000;
  for (const s of sucettes) {
    if (!s.revele) continue;
    s.tete.rotation.y += dt * (survol === s.e.id || active === s.e.id ? 3 : .8);
    const actif = active === s.e.id, maison = s.e.id === 'quebec';
    const pulse = (tsec * .8 + s.phase) % 1;
    if (actif || maison) { s.anneau.scale.setScalar(1 + pulse * 3.5); s.anneau.material.opacity = (1 - pulse) * (actif ? .9 : .5); }
    else s.anneau.material.opacity = 0;
    const cible = survol === s.e.id || actif ? 1.35 : 1;
    s.lueur.scale.setScalar(THREE.MathUtils.lerp(s.lueur.scale.x, (maison ? .22 : .16) * cible * (1 + Math.sin(tsec * 2 + s.phase) * .08), .15));
  }

  for (const a of arcs) {
    if (!a.voyageur.visible) continue;
    a.t = (a.t + dt * a.vitesse) % 1;
    a.voyageur.position.copy(a.courbe.getPoint(a.t));
    a.voyageur.material.opacity = Math.sin(a.t * Math.PI);
  }

  if (cometeRevelee) {
    if (!cometeEnPause) angleComete += dt * (REDUIT ? .05 : .14);
    comete.position.copy(positionComete(angleComete));
    cometeBoule.rotation.y += dt * 1.5; cometeBoule.rotation.x += dt * .4;
    cometeLueur.scale.setScalar((survol === 'insolite' || active === 'insolite' ? .42 : .32) * (1 + Math.sin(tsec * 3) * .08));
    traineePos.copyWithin(3, 0, (N_TRAINEE - 1) * 3);
    traineePos.set(positionComete(angleComete - .012).toArray(), 0);
    traineeGeo.attributes.position.needsUpdate = true;
  }

  for (const b of bonbonsFlottants) {
    if (!b.g.visible) continue;
    b.a += dt * b.v;
    b.g.position.copy(b.depart).applyAxisAngle(b.axe, b.a).multiplyScalar(b.r);
    b.g.rotation.x += dt * b.spin.x * .6; b.g.rotation.y += dt * b.spin.y * .6;
  }

  for (let i = eclats.length - 1; i >= 0; i--) {
    const e = eclats[i]; e.t += dt;
    const p = e.pts.geometry.attributes.position;
    e.v.forEach((v, j) => { p.setXYZ(j, p.getX(j) + v.x * dt, p.getY(j) + v.y * dt, p.getZ(j) + v.z * dt); v.multiplyScalar(.95); });
    p.needsUpdate = true;
    e.pts.material.opacity = Math.max(0, 1 - e.t / 1.3);
    if (e.t > 1.3) { scene.remove(e.pts); e.pts.geometry.dispose(); e.pts.material.dispose(); eclats.splice(i, 1); }
  }

  etoiles.rotation.y += dt * .004;
  poussiere.rotation.y -= dt * .02;

  if (!filmOuvert) {
    majEtiquettes(now);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(boucle);
}
requestAnimationFrame(boucle);

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

/* ------------------------------------------------------------------ */
/* Glou, la mascotte, et les films                                      */
/* ------------------------------------------------------------------ */
const glou = new Mascotte($('#glou'));
const boutique = creerBoutique({ escales: TOUTES, selections: SELECTIONS, glou, son, ouvrirEscale, calme: REDUIT, adresse: 'La Grande Place, 80A, rue Saint-Germain Est' });
document.addEventListener('click', ev => { const b = ev.target.closest('[data-boutique-pays]'); if (b) boutique.ouvrir('catalogue', { pays: b.dataset.boutiquePays }); });
let filmOuvert = false;

// Films déjà vus (salle de cinéma)
const filmsVus = new Set(JSON.parse(localStorage.getItem('ptit-glouton-films') || '[]'));
function marquerVu(id) { filmsVus.add(id); localStorage.setItem('ptit-glouton-films', JSON.stringify([...filmsVus])); }

function lancerFilm(id, { depart, enchainer = false } = {}) {
  const e = PAR_ID[id]; if (!e) return;
  document.querySelectorAll('dialog[open]').forEach(d => d.close());
  if (active !== id) ouvrirEscale(id);
  arreterGuide();
  filmOuvert = true;
  glou.taire();
  const i = VISITABLES.findIndex(x => x.id === id);
  const dernier = enchainer && i === VISITABLES.length - 1;
  const suivant = VISITABLES[(i + 1) % VISITABLES.length];
  ouvrirFilm(e, {
    couleur: SELECTIONS[e.selection].couleur,
    carte, maison: MAISON, depart, enchainer: enchainer && !dernier,
    suivantNom: suivant.pays,
    onVu: marquerVu,
    onFin: () => { filmOuvert = false; },
    onPanier: () => boutique.ouvrir('catalogue', { pays: e.produits.length ? id : undefined }),
    onSuivant: () => {
      ouvrirEscale(suivant.id);
      setTimeout(() => lancerFilm(suivant.id, { enchainer }), 500);
    },
  });
}
function marathon() { lancerFilm(VISITABLES[0].id, { enchainer: true }); }

function rendreCinema() {
  $('#affiches').innerHTML = TOUTES.map(e => {
    const n = EPISODES_FILM.filter(c => c.id !== 'tradition' || e.tradition).length;
    return `<button class="affiche ${e.aVenir ? 'a-venir' : ''}" data-film-id="${e.id}" style="--c:${SELECTIONS[e.selection].couleur}">
      <div class="affiche-decor">${svgDecor({ id: 'affiche-' + e.id, ...e.scene })}</div>
      <span class="affiche-drapeau" aria-hidden="true">${e.drapeau}</span>
      ${filmsVus.has(e.id) ? '<span class="affiche-vu">✓ Vu</span>' : ''}
      <div class="affiche-texte"><strong>${echap(e.pays)}</strong><small>${echap(e.titre)}</small><em>${n} épisodes${e.aVenir ? ' · bientôt en boutique' : ''}</em></div>
    </button>`;
  }).join('');
  $('[data-reglage="son"]').setAttribute('aria-pressed', son.actif);
  const bv = $('[data-reglage="voix"]');
  bv.hidden = !voix.disponible; bv.setAttribute('aria-pressed', voix.actif);
}
$('#chapitre-cinema').addEventListener('click', ev => {
  const a = ev.target.closest('[data-film-id]');
  if (a) return lancerFilm(a.dataset.filmId);
  if (ev.target.closest('[data-marathon]')) return marathon();
  const r = ev.target.closest('[data-reglage]');
  if (r) {
    const on = r.dataset.reglage === 'son' ? son.basculer() : voix.basculer();
    r.setAttribute('aria-pressed', on);
    if (on && r.dataset.reglage === 'voix') voix.dire('Bonjour ! Je suis Glou, et je vais te raconter le voyage.');
    else if (on) son.pop();
  }
});

function pasEncoreVisitee() {
  const reste = VISITABLES.filter(e => !visites.has(e.id));
  const liste = reste.length ? reste : VISITABLES;
  return liste[Math.floor(Math.random() * liste.length)];
}

function reagirGlou(e, nouveau) {
  const n = VISITABLES.filter(x => visites.has(x.id)).length;
  const film = { label: '🎬 Voir le film', fn: () => lancerFilm(e.id) };
  if (nouveau && n === VISITABLES.length) {
    glou.manger();
    glou.dire('INCROYABLE ! Tu as fait le tour du monde ! Ton panier « Tour du monde » t’attend en boutique 🎉', { actions: [{ label: '🎁 Voir les paniers', fn: () => ouvrirChapitre('paniers') }], humeur: 'saute' });
  } else if (nouveau && n === 5) {
    glou.manger();
    glou.dire('Cinq tampons déjà ! Avec tout ça, on peut composer un vrai panier voyage.', { actions: [film, { label: '🎁 Composer', fn: () => boutique.ouvrir('atelier') }], humeur: 'saute' });
  } else if (nouveau && n === 1) {
    glou.manger();
    glou.dire('Premier tampon dans ton passeport ! ' + e.glou, { actions: [film] });
  } else {
    if (nouveau) glou.manger();
    glou.dire(e.glou, { actions: [film], humeur: nouveau ? null : 'salue' });
  }
}

function menuGlou() {
  const astuces = TOUTES.filter(e => !e.aVenir);
  glou.dire('On fait quoi maintenant ? Moi, j’ai faim de découvertes !', {
    humeur: 'saute',
    actions: [
      { label: '🎲 Surprends-moi', fn: () => ouvrirEscale(pasEncoreVisitee().id) },
      { label: '🎬 Un film', fn: () => lancerFilm(active || pasEncoreVisitee().id) },
      { label: '🍿 Le cinéma', fn: () => ouvrirChapitre('cinema') },
      { label: '🛍️ La boutique', fn: () => boutique.ouvrir('catalogue') },
      { label: '🎨 Emballer un cadeau', fn: () => boutique.ouvrir('atelier') },
      { label: '💡 Une anecdote', fn: () => { const e = astuces[Math.floor(Math.random() * astuces.length)]; glou.dire(`${e.drapeau} ${e.saviezVous}`, { actions: [{ label: `Aller en ${e.pays}`, fn: () => ouvrirEscale(e.id) }], humeur: 'etonne' }); } },
      { label: '🧳 Passeport', fn: () => ouvrirChapitre('passeport') },
    ],
  });
}
$('#glou .glou-corps').addEventListener('click', menuGlou);

// Si le visiteur hésite, Glou propose une destination.
let inactif;
function relancerInactivite() {
  clearTimeout(inactif);
  inactif = setTimeout(() => {
    if (!interfacePrete || filmOuvert || boutique.estOuverte() || document.querySelector('dialog[open]')) return relancerInactivite();
    const e = pasEncoreVisitee();
    glou.dire(`Psst… et si on allait ${e.id === 'insolite' ? 'dans la Zone Insolite' : `en ${e.pays}`} ? ${e.drapeau}`, { actions: [{ label: 'Allons-y !', fn: () => ouvrirEscale(e.id) }, { label: '🎬 Le film', fn: () => lancerFilm(e.id) }], humeur: 'salue' });
    relancerInactivite();
  }, 35000);
}
['pointerdown', 'keydown', 'wheel'].forEach(t => addEventListener(t, relancerInactivite, { passive: true }));

/* ------------------------------------------------------------------ */
/* Chargement et introduction                                           */
/* ------------------------------------------------------------------ */
ESCALES.forEach(creerSucette);
const arcsParId = Object.fromEntries(ESCALES.filter(e => e.id !== 'quebec' && !e.aVenir).map(e => [e.id, creerArc(e)]));

let interfacePrete = false;
const caption = $('#caption');
async function legende(txt, duree = 2600) {
  caption.textContent = txt; caption.classList.add('visible');
  await sleep(duree);
  caption.classList.remove('visible');
  await sleep(500);
}

let introAnnulee = false;
const btnPartir = $('#btn-partir');
async function chargerCarte() {
  try {
    const r = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
    const topo = await r.json();
    peindreTerres(topo);
    texCarte.needsUpdate = true;
  } catch (err) {
    console.warn('Carte du monde indisponible, globe simplifié.', err);
  }
  btnPartir.disabled = false;
  btnPartir.querySelector('.btn-txt').textContent = '✨ Ouvrir la carte magique';
}
chargerCarte();
$('.intro-glou').innerHTML = svgGlou();
cielIntro($('.intro-etoiles'));

// Ciel de l’intro : étoiles qui scintillent, étoiles filantes et une constellation en forme de sucette.
function cielIntro(c) {
  const x = c.getContext('2d');
  const rnd = (a, b) => a + Math.random() * (b - a);
  const teintes = ['255,250,235', '255,236,190', '210,190,255', '255,190,210', '190,215,255'];
  let W = 0, H = 0, etoiles = [], filantes = [], prochaine = 1.5, t = 0, dernier = performance.now();
  // sucette : un cercle de 7 étoiles et un bâton de 3
  const consto = [...Array.from({ length: 7 }, (_, i) => [.16 + Math.cos(i / 7 * 6.283) * .05, .22 + Math.sin(i / 7 * 6.283) * .085]), [.19, .33], [.215, .43], [.24, .53]];
  const liens = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [1, 7], [7, 8], [8, 9]];
  function taille() {
    const d = Math.min(devicePixelRatio, 2);
    W = c.width = innerWidth * d; H = c.height = innerHeight * d;
    etoiles = Array.from({ length: Math.round(innerWidth * innerHeight / 2600) }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(.4, 1.6) * d * (Math.random() < .06 ? 2 : 1), ph: rnd(0, 6.3), v: rnd(.6, 2.4), c: teintes[Math.floor(rnd(0, teintes.length))], p: rnd(.2, 1) }));
  }
  taille(); addEventListener('resize', taille);
  const etoile = (sx, sy, r, a, col) => {
    const g = x.createRadialGradient(sx, sy, 0, sx, sy, r * 4);
    g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
    x.fillStyle = g; x.beginPath(); x.arc(sx, sy, r * 4, 0, 7); x.fill();
    if (r > 1.8) { x.strokeStyle = `rgba(${col},${a * .5})`; x.lineWidth = .7; x.beginPath(); x.moveTo(sx - r * 6, sy); x.lineTo(sx + r * 6, sy); x.moveTo(sx, sy - r * 6); x.lineTo(sx, sy + r * 6); x.stroke(); }
  };
  function boucle(now) {
    if ($('#intro').classList.contains('parti')) return;
    const dt = Math.min(.05, (now - dernier) / 1000); dernier = now; t += dt;
    x.clearRect(0, 0, W, H);
    for (const s of etoiles) {
      s.x -= s.p * 4 * dt; if (s.x < -10) s.x = W + 10; // lente dérive du ciel
      etoile(s.x, s.y, s.r, .25 + .75 * Math.abs(Math.sin(t * s.v + s.ph)) * (.5 + s.p / 2), s.c);
    }
    // constellation qui se dessine peu à peu
    const prog = Math.min(1, Math.max(0, (t - 1.5) / 6)), d = Math.min(devicePixelRatio, 2);
    x.strokeStyle = 'rgba(245,201,122,.32)'; x.lineWidth = d; x.setLineDash([4 * d, 5 * d]);
    liens.slice(0, Math.ceil(prog * liens.length)).forEach(([a, b]) => { x.beginPath(); x.moveTo(consto[a][0] * W, consto[a][1] * H); x.lineTo(consto[b][0] * W, consto[b][1] * H); x.stroke(); });
    x.setLineDash([]);
    consto.forEach(([px, py], i) => etoile(px * W, py * H, 2.2 * d, Math.min(1, prog * 3 - i * .15 + .3) * (.7 + .3 * Math.sin(t * 2 + i)), '255,236,190'));
    // étoiles filantes
    prochaine -= dt;
    if (prochaine <= 0) { prochaine = rnd(2.5, 6); filantes.push({ x: rnd(.2, 1.1) * W, y: rnd(-.05, .35) * H, vx: -rnd(600, 950) * d, vy: rnd(250, 420) * d, vie: 0 }); }
    filantes = filantes.filter(f => {
      f.vie += dt; f.x += f.vx * dt; f.y += f.vy * dt;
      const a = Math.max(0, 1 - f.vie / 1.1), l = .09;
      const g = x.createLinearGradient(f.x, f.y, f.x - f.vx * l, f.y - f.vy * l);
      g.addColorStop(0, `rgba(255,244,214,${a})`); g.addColorStop(1, 'rgba(255,244,214,0)');
      x.strokeStyle = g; x.lineWidth = 2 * d; x.lineCap = 'round';
      x.beginPath(); x.moveTo(f.x, f.y); x.lineTo(f.x - f.vx * l, f.y - f.vy * l); x.stroke();
      etoile(f.x, f.y, 1.6 * d, a, '255,244,214');
      return a > 0;
    });
    requestAnimationFrame(boucle);
  }
  requestAnimationFrame(boucle);
}

btnPartir.addEventListener('click', () => lancerIntro());
$('#btn-passer').addEventListener('click', () => { introAnnulee = true; caption.classList.remove('visible'); finirIntro(); });

async function lancerIntro() {
  $('#intro').classList.add('parti');
  $('#btn-passer').hidden = false;
  glou.montrer();
  glou.dire('Accroche ta tuque, on décolle ! ✈️', { humeur: 'saute', duree: 3800 });
  const ordre = ESCALES.filter(e => e.id !== 'quebec')
    .sort((a, b) => ((a.lon - MAISON.lon + 360) % 360) - ((b.lon - MAISON.lon + 360) % 360));

  if (REDUIT) camera.position.copy(latLon(MAISON.lat - 5, MAISON.lon + 40, 3.8));
  else volerVers(latLon(MAISON.lat, MAISON.lon), 3.0, 2800, 0);
  await legende('Tout commence ici, à Rimouski…', 2400);
  if (introAnnulee) return;
  reveler(sucettes[0]);
  await sleep(600);
  if (introAnnulee) return;
  caption.textContent = '…du coin de la rue à l’autre bout du monde.'; caption.classList.add('visible');
  if (!REDUIT) volerVers(latLon(32, 45), 3.7, 6200, .2);
  bonbonsFlottants.forEach(b => { b.g.visible = true; });
  for (const e of ordre) {
    if (introAnnulee) return;
    const s = sucettes.find(x => x.e.id === e.id);
    const arc = arcsParId[e.id];
    if (arc) revelerArc(arc, 800).then(() => reveler(s)); else reveler(s);
    await sleep(330);
  }
  await sleep(900);
  if (introAnnulee) return;
  caption.classList.remove('visible');
  revelerComete();
  await legende('Et parfois, une gourmandise vient… d’Internet.', 2300);
  if (introAnnulee) return;
  finirIntro();
}

function finirIntro() {
  if (interfacePrete) return;
  // tout révéler (si l’intro a été passée)
  for (const s of sucettes) reveler(s, { silence: true });
  for (const a of Object.values(arcsParId)) { a.geo.setDrawRange(0, a.total); a.voyageur.visible = true; }
  if (!cometeRevelee) revelerComete(true);
  bonbonsFlottants.forEach(b => { b.g.visible = true; });
  $('#intro').classList.add('parti');
  $('#btn-passer').hidden = true;
  demarrerInterface();
  const cible = location.hash.slice(1);
  if (cible.startsWith('boutique')) { controls.enabled = true; boutique.ouvrir(cible === 'boutique-atelier' ? 'atelier' : 'catalogue'); }
  else if (PAR_ID[cible]) ouvrirEscale(cible);
  else {
    if (vol) { vol.res(); vol = null; }
    controls.enabled = true;
    controls.autoRotate = !REDUIT;
    legende('Touchez une sucette pour écouter son histoire.', 3200);
    setTimeout(() => glou.dire('Moi, c’est Glou ! Touche une sucette sur le globe : chaque pays cache une histoire… et des bonbons. Clique sur moi si tu veux un conseil !', {
      actions: [
        { label: '🎲 Surprends-moi', fn: () => ouvrirEscale(pasEncoreVisitee().id) },
        { label: '🎬 Un film', fn: () => lancerFilm(pasEncoreVisitee().id) },
      ],
    }), 1200);
  }
  relancerInactivite();
}

function demarrerInterface() {
  interfacePrete = true;
  $('.topbar').hidden = false;
  glou.montrer();
  $('.dock').hidden = false;
  majListe(); majCompteur();
  if (large()) basculerEscales(true);
}

// Lien direct vers la boutique : on passe l’introduction.
if (location.hash.startsWith('#boutique')) finirIntro();
