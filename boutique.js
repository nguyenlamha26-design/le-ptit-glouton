// La boutique en ligne du P’tit Glouton : catalogue par pays, panier d’achat
// et atelier d’emballage (panier en osier, bouquet, boîte, valise, bocal, sac).
// Le panier est gardé dans le navigateur ; la commande se règle en boutique.

const echap = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const argent = n => n.toLocaleString('fr-CA', { style: 'currency', currency: 'CAD' });
const CLE = 'ptit-glouton-panier';

// Prix indicatifs (en dollars canadiens) : à ajuster par l’équipe.
export const PRIX = {
  'Douceurs de l’érable': 8.99, 'Trouvailles d’ici': 6.99,
  'Pepero': 2.99, 'Buldak, nouilles piquantes au poulet': 4.49, 'Choco Pie': 6.99, 'Lait aromatisé': 8.99, 'Marine Boy': 2.49,
  'KitKat japonais': 5.99, 'Kits à cuisiner': 5.49,
  'Lay’s, saveurs exclusives de Chine': 3.99, 'Pâtisseries et snacks chinois': 4.99,
  'Mochis': 4.49, 'Choux à la crème': 2.99,
  'Bonbons Alpenliebe': 4.99, 'Bonbons durs': 2.99, 'Calmar épicé': 2.49,
  'Biscuits LU': 3.99, 'Bonbons gélifiés': 2.99, 'Tablettes de chocolat': 3.49, 'Hobnobs': 4.49,
  'Tijgernootjes et Borrelnootjes': 6.49, 'Biscuits au fromage': 4.29, 'Croissants et biscuits': 5.49,
  'Croustilles roulées': 3.49, 'Chin Chin': 3.49, 'Croustilles de plantain': 2.29, 'Plats ouest-africains': 7.99, 'Croustilles': 3.99,
  'Bean Boozled': 9.99, 'Dalgona Squid Game et biscuits Stranger Things': 7.99, 'Peelerz, gommes à éplucher': 6.99,
  'Ourson géant': 14.99, 'Gummies rétro': 5.99, 'Gummies thématiques': 3.99,
};

export const EMBALLAGES = [
  { id: 'panier', nom: 'Panier en osier', emoji: '🧺', prix: 12, capacite: 14, texte: 'Le grand classique, garni de papier de soie et noué d’un ruban.' },
  { id: 'bouquet', nom: 'Bouquet gourmand', emoji: '💐', prix: 10, capacite: 12, texte: 'Les gourmandises piquées comme des fleurs, emballées en cornet.' },
  { id: 'boite', nom: 'Boîte cadeau', emoji: '🎁', prix: 6, capacite: 9, texte: 'Une boîte chocolat aux couleurs de la boutique, avec un gros nœud.' },
  { id: 'valise', nom: 'Valise du voyageur', emoji: '🧳', prix: 15, capacite: 12, texte: 'Une petite valise couverte d’autocollants des pays visités.' },
  { id: 'bocal', nom: 'Bocal en verre', emoji: '🫙', prix: 7, capacite: 8, texte: 'Un bocal transparent, idéal pour les petites douceurs.' },
  { id: 'sac', nom: 'Sac kraft', emoji: '🛍️', prix: 2, capacite: 10, texte: 'Simple et joli, pour un cadeau sur le pouce.' },
];
const RUBANS = ['#d9332b', '#E8843A', '#F5C97A', '#3FB58E', '#1f6b4a', '#6E9BE8', '#2b3a7a', '#B57BFF', '#F0607E', '#7B3F1E', '#fff4e2'];
const PAPIERS = ['#ffd6e0', '#fde9b8', '#cdeee0', '#d6e4ff', '#eadcff', '#fefaf4', '#c8372d', '#1f5c45', '#2c3568', '#d3a56c'];
const MOTIFS = [['uni', 'Uni'], ['pois', 'Pois'], ['rayures', 'Rayures'], ['vichy', 'Vichy'], ['etoiles', 'Étoiles'], ['coeurs', 'Cœurs']];
const NOEUDS = [['classique', 'Classique'], ['royal', 'Royal'], ['pompon', 'Pompon']];
const DECOS = [['fleurs', '🌸', 'Fleurs séchées'], ['feuillage', '🌿', 'Eucalyptus'], ['lumieres', '✨', 'Guirlande lumineuse'], ['sucettes', '🍭', 'Sucettes'], ['bonbons', '🍬', 'Papillotes'], ['confettis', '🎊', 'Confettis']];
const AMBIANCES = [['boutique', '🏠', 'Boutique'], ['fete', '🎈', 'Fête'], ['noel', '🎄', 'Noël'], ['amour', '💝', 'Amour'], ['nuit', '🌙', 'Nuit étoilée']];
// Un style complet en un clic : tout reste modifiable ensuite.
const STYLES = [
  { nom: 'Confiserie', ruban: '#d9332b', papier: '#ffd6e0', motif: 'rayures', noeud: 'classique', deco: ['sucettes', 'bonbons', 'feuillage'], ambiance: 'boutique' },
  { nom: 'Champêtre', ruban: '#fff4e2', papier: '#cdeee0', motif: 'vichy', noeud: 'classique', deco: ['fleurs', 'feuillage'], ambiance: 'boutique' },
  { nom: 'Anniversaire', ruban: '#6E9BE8', papier: '#fde9b8', motif: 'pois', noeud: 'pompon', deco: ['confettis', 'sucettes', 'bonbons'], ambiance: 'fete' },
  { nom: 'Temps des Fêtes', ruban: '#d9332b', papier: '#1f5c45', motif: 'etoiles', noeud: 'royal', deco: ['lumieres', 'sucettes', 'feuillage'], ambiance: 'noel' },
  { nom: 'Coup de cœur', ruban: '#F0607E', papier: '#fefaf4', motif: 'coeurs', noeud: 'royal', deco: ['fleurs', 'bonbons'], ambiance: 'amour' },
  { nom: 'Mille et une nuits', ruban: '#F5C97A', papier: '#2c3568', motif: 'etoiles', noeud: 'pompon', deco: ['lumieres', 'feuillage'], ambiance: 'nuit' },
];

/* ------------------------------------------------------------------ */
/* Dessin de secours (SVG 600 × 600), si la 3D n’est pas disponible     */
/* ------------------------------------------------------------------ */
// Emplacements des produits pour chaque emballage, dans l’ordre de remplissage : [x, y, taille].
const EMPLACEMENTS = {
  panier: [[300, 318, 92], [228, 322, 90], [372, 322, 90], [160, 312, 84], [440, 312, 84], [265, 262, 88], [338, 262, 88], [200, 270, 82], [405, 270, 82], [300, 210, 86], [235, 218, 80], [368, 218, 80], [275, 165, 78], [330, 162, 78]],
  bouquet: [[300, 140, 86], [205, 172, 82], [395, 172, 82], [125, 240, 78], [475, 240, 78], [255, 228, 80], [345, 228, 80], [180, 300, 76], [420, 300, 76], [300, 290, 80], [92, 330, 70], [508, 330, 70]],
  boite: [[300, 300, 92], [210, 302, 90], [390, 302, 90], [255, 250, 86], [345, 250, 86], [175, 258, 80], [425, 258, 80], [300, 205, 84], [220, 210, 78]],
  valise: [[180, 390, 82], [270, 392, 82], [360, 392, 82], [440, 388, 76], [205, 345, 80], [295, 342, 80], [385, 345, 80], [160, 300, 74], [250, 296, 76], [340, 296, 76], [430, 300, 74], [300, 255, 72]],
  bocal: [[250, 488, 74], [350, 488, 74], [300, 435, 72], [245, 385, 70], [355, 385, 70], [300, 335, 70], [250, 285, 66], [350, 285, 66]],
  sac: [[300, 312, 96], [222, 318, 90], [378, 318, 90], [262, 262, 90], [340, 262, 90], [182, 272, 80], [420, 272, 80], [300, 215, 86], [235, 222, 78], [368, 222, 78]],
};

function svgProduit(it, [x, y, s], i) {
  const r = ((i * 37) % 17) - 8;
  const contenu = it.img
    ? `<rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s * .16}" fill="#fff" stroke="rgba(74,36,17,.14)" stroke-width="2"/><image href="${it.img}" x="${-s / 2 + 5}" y="${-s / 2 + 5}" width="${s - 10}" height="${s - 10}" preserveAspectRatio="xMidYMid meet"/>`
    : `<rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s * .16}" fill="#fff" stroke="rgba(74,36,17,.14)" stroke-width="2"/><text y="${s * .2}" font-size="${s * .58}" text-anchor="middle" font-family="Noto Color Emoji, Segoe UI Emoji, sans-serif">${it.emoji || '🍬'}</text>`;
  return `<g transform="translate(${x} ${y}) rotate(${r})"><g class="it" style="animation-delay:${i * .07}s"><g filter="url(#ombre-it)">${contenu}</g></g></g>`;
}
const noeud = (x, y, c, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">
  <path d="M0 0 C-30 -34 -62 -18 -54 4 C-48 22 -20 14 0 0Z M0 0 C30 -34 62 -18 54 4 C48 22 20 14 0 0Z" fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="2"/>
  <path d="M-4 4 L-26 54 L-14 50 L-6 62 Z M4 4 L26 54 L14 50 L6 62Z" fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="2"/>
  <circle r="11" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2"/></g>`;
function etiquette(x, y, texte) {
  if (!texte) return '';
  const mots = texte.split(/\s+/), lignes = []; let l = '';
  for (const m of mots) { if ((l + ' ' + m).trim().length > 18) { lignes.push(l.trim()); l = ''; } l += ' ' + m; }
  if (l.trim()) lignes.push(l.trim());
  const L = lignes.slice(0, 4), h = 36 + L.length * 20;
  return `<g class="etiq" transform="translate(${x} ${y}) rotate(-7)"><path d="M0 -40 Q-6 -18 0 0" stroke="#7B3F1E" stroke-width="2" fill="none"/>
    <path d="M-70 0 H62 L76 ${h / 2} L62 ${h} H-70Z" fill="#fefaf4" stroke="#d4a96a" stroke-width="2" filter="url(#ombre-it)"/><circle cx="62" cy="${h / 2}" r="5" fill="#d4a96a"/>
    ${L.map((t, i) => `<text x="-4" y="${30 + i * 20}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="16" fill="#4a2411">${echap(t)}</text>`).join('')}</g>`;
}
const autocollants = (drapeaux, pos) => drapeaux.slice(0, pos.length).map((d, i) => { const [x, y, r] = pos[i]; return `<g transform="translate(${x} ${y}) rotate(${r})"><circle r="22" fill="#fefaf4" stroke="rgba(0,0,0,.15)" stroke-width="2"/><text y="9" font-size="26" text-anchor="middle" font-family="Noto Color Emoji, Segoe UI Emoji, sans-serif">${d}</text></g>`; }).join('');
const soie = (cx, cy, rx, ry, c, n = 22) => `<path d="${Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI + Math.PI * i / n, rr = i % 2 ? 1 : 1.22; return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rx * rr).toFixed(1)} ${(cy + Math.sin(a) * ry * rr * 2.2).toFixed(1)}`; }).join(' ')} Z" fill="${c}" stroke="rgba(0,0,0,.08)" stroke-width="2"/>`;

export function svgEmballage(type, items, { ruban = RUBANS[0], papier = PAPIERS[0], message = '', drapeaux = [], stickers = true } = {}) {
  const slots = EMPLACEMENTS[type];
  const places = items.slice(0, slots.length).map((it, i) => ({ it, s: slots[i], i }));
  const ordre = [...places].sort((a, b) => a.s[1] - b.s[1]); // les plus hauts derrière
  const prods = ordre.map(p => svgProduit(p.it, p.s, p.i)).join('');
  const D = stickers ? drapeaux : [];
  let arriere = '', avant = '';
  switch (type) {
    case 'panier':
      arriere = `<path d="M128 330 C128 40 472 40 472 330" stroke="#8a4f22" stroke-width="20" fill="none"/><path d="M128 330 C128 40 472 40 472 330" stroke="#c98b4b" stroke-width="8" fill="none" stroke-dasharray="14 10"/>
        <ellipse cx="300" cy="332" rx="186" ry="40" fill="#5c3214"/>${soie(300, 330, 180, 28, papier)}`;
      avant = `<path d="M108 330 L150 528 Q300 562 450 528 L492 330 Q300 378 108 330Z" fill="url(#osier)" stroke="#8a4f22" stroke-width="4"/>
        <path d="M108 330 Q300 382 492 330" stroke="#a8692e" stroke-width="16" fill="none" stroke-linecap="round"/>
        ${autocollants(D, [[190, 440, -12], [300, 470, 6], [410, 440, 12]])}${noeud(300, 360, ruban)}`;
      break;
    case 'bouquet': {
      const base = [300, 470];
      arriere = places.map(p => `<path d="M${base[0]} ${base[1]} L${p.s[0]} ${p.s[1]}" stroke="#7a5230" stroke-width="5"/>`).join('')
        + `<g fill="#3FB58E" opacity=".9"><ellipse cx="190" cy="360" rx="70" ry="22" transform="rotate(-35 190 360)"/><ellipse cx="410" cy="360" rx="70" ry="22" transform="rotate(35 410 360)"/><ellipse cx="300" cy="320" rx="22" ry="80"/><ellipse cx="140" cy="300" rx="60" ry="18" transform="rotate(-20 140 300)"/><ellipse cx="460" cy="300" rx="60" ry="18" transform="rotate(20 460 300)"/></g>`;
      avant = `<path d="M170 380 L300 592 L430 380 Q300 420 170 380Z" fill="${papier}" stroke="rgba(0,0,0,.12)" stroke-width="3"/>
        <path d="M205 405 L300 592 L395 405 Q300 440 205 405Z" fill="#c9a06b" stroke="rgba(0,0,0,.15)" stroke-width="3"/>
        <path d="M230 440 L300 592 M300 430 L300 592 M370 440 L300 592" stroke="rgba(0,0,0,.08)" stroke-width="3"/>
        ${autocollants(D, [[262, 470, -10], [338, 470, 10]])}${noeud(300, 515, ruban, 1.05)}`;
      break;
    }
    case 'boite':
      arriere = `<g transform="rotate(-10 420 200)"><rect x="290" y="150" width="250" height="66" rx="10" fill="#5e2f14"/><rect x="290" y="150" width="250" height="16" rx="6" fill="#8a4f22"/><rect x="400" y="150" width="30" height="66" fill="${ruban}"/></g>
        <rect x="140" y="318" width="320" height="20" fill="#3a1b0b"/>${soie(300, 322, 165, 26, papier)}`;
      avant = `<rect x="138" y="320" width="324" height="214" rx="10" fill="#7B3F1E" stroke="#4a2411" stroke-width="4"/><rect x="138" y="320" width="324" height="22" fill="#8f4c26"/>
        <rect x="286" y="320" width="28" height="214" fill="${ruban}"/><rect x="138" y="414" width="324" height="26" fill="${ruban}"/>
        ${autocollants(D, [[190, 380, -10], [410, 380, 10], [190, 490, 8], [410, 490, -8]])}
        <g transform="translate(300 488)"><circle r="30" fill="#fefaf4"/><text y="-2" font-size="12" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" fill="#7B3F1E">P’tit</text><text y="13" font-size="12" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" fill="#7B3F1E">Glouton</text></g>
        ${noeud(300, 330, ruban, 1.1)}`;
      break;
    case 'valise':
      arriere = `<rect x="108" y="80" width="384" height="250" rx="28" fill="#c0703a" stroke="#7a3f18" stroke-width="5"/><rect x="128" y="100" width="344" height="210" rx="18" fill="${papier}" opacity=".9"/>
        <path d="M128 140 H472 M128 260 H472" stroke="rgba(0,0,0,.08)" stroke-width="6"/>
        ${autocollants(D, [[170, 130, -14], [430, 130, 12], [175, 285, 9], [425, 280, -10], [300, 118, 4]])}
        <rect x="100" y="320" width="400" height="40" rx="12" fill="#5e2f14"/>`;
      avant = `<rect x="96" y="410" width="408" height="128" rx="24" fill="#a85d2c" stroke="#7a3f18" stroke-width="5"/>
        <rect x="150" y="410" width="22" height="128" fill="#5e2f14"/><rect x="428" y="410" width="22" height="128" fill="#5e2f14"/>
        <rect x="140" y="458" width="42" height="26" rx="5" fill="#F5C97A"/><rect x="418" y="458" width="42" height="26" rx="5" fill="#F5C97A"/>
        <path d="M260 538 Q300 572 340 538" stroke="#5e2f14" stroke-width="10" fill="none"/>${noeud(300, 430, ruban, .8)}`;
      break;
    case 'bocal':
      arriere = `<rect x="188" y="200" width="224" height="346" rx="46" fill="rgba(255,255,255,.16)"/>`;
      avant = `<rect x="188" y="200" width="224" height="346" rx="46" fill="rgba(220,240,255,.10)" stroke="rgba(255,255,255,.75)" stroke-width="5"/>
        <path d="M212 250 Q206 380 216 500" stroke="rgba(255,255,255,.55)" stroke-width="10" stroke-linecap="round" fill="none"/>
        <rect x="200" y="166" width="200" height="40" rx="10" fill="#d4a96a" stroke="#8a5a2a" stroke-width="3"/>
        ${soie(300, 168, 118, 14, papier, 30)}<rect x="196" y="198" width="208" height="12" fill="${ruban}"/>
        ${autocollants(D, [[300, 470, 0]])}${noeud(360, 205, ruban, .75)}`;
      break;
    case 'sac':
      arriere = `<path d="M200 340 C200 200 260 200 262 300 M338 300 C340 200 400 200 400 340" stroke="#8a5a2a" stroke-width="7" fill="none"/>
        <path d="M168 332 L432 332 L440 345 L160 345Z" fill="#a37a48"/>${soie(300, 334, 150, 30, papier)}`;
      avant = `<path d="M160 340 L140 570 L460 570 L440 340Z" fill="#c9a06b" stroke="#8a5a2a" stroke-width="4"/>
        <path d="M160 340 L440 340" stroke="#a37a48" stroke-width="10"/><path d="M180 370 L168 560 M420 370 L432 560" stroke="rgba(0,0,0,.08)" stroke-width="4"/>
        <g transform="translate(300 460)"><circle r="44" fill="#7B3F1E"/><text y="-4" font-size="15" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" fill="#F5C97A">P’tit</text><text y="15" font-size="15" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" fill="#F5C97A">Glouton</text></g>
        ${autocollants(D, [[200, 410, -12], [400, 410, 12], [210, 530, 6], [390, 530, -6]])}${noeud(262, 352, ruban, .7)}`;
      break;
  }
  const tag = type === 'bouquet' ? etiquette(495, 440, message) : type === 'bocal' ? etiquette(470, 250, message) : etiquette(515, 410, message);
  return `<svg class="emballage-svg" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aperçu de l’emballage">
    <defs>
      <pattern id="osier" width="34" height="22" patternUnits="userSpaceOnUse"><rect width="34" height="22" fill="#c98b4b"/><path d="M0 11 Q8 3 17 11 T34 11" stroke="#a8692e" stroke-width="5" fill="none"/><path d="M0 0 V22 M17 0 V22" stroke="#8a4f22" stroke-width="2" opacity=".45"/></pattern>
      <filter id="ombre-it" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-opacity=".25"/></filter>
    </defs>
    <ellipse cx="300" cy="560" rx="230" ry="26" fill="rgba(74,36,17,.18)"/>
    ${arriere}${prods}${avant}${tag}
  </svg>`;
}

/* ------------------------------------------------------------------ */
/* Boutique                                                             */
/* ------------------------------------------------------------------ */
export function creerBoutique({ escales, selections, glou, son, ouvrirEscale, adresse, calme = false }) {
  const racine = document.getElementById('boutique');
  const tiroir = document.getElementById('tiroir-panier');
  const PRODUITS = escales.flatMap(e => e.produits.map((p, i) => ({ pid: `${e.id}-${i}`, e, p, prix: PRIX[p.nom] ?? 4.99 })));
  const PAR_PID = Object.fromEntries(PRODUITS.map(x => [x.pid, x]));
  const ORDRE_SEL = Object.keys(selections);

  // État
  const lu = JSON.parse(localStorage.getItem(CLE) || '{}');
  const etat = {
    lignes: (lu.lignes || []).filter(l => PAR_PID[l.pid]),
    emballage: lu.emballage || 'panier', ruban: lu.ruban || RUBANS[0], papier: lu.papier || PAPIERS[0],
    message: lu.message || '', stickers: lu.stickers ?? true,
    motif: lu.motif || 'pois', noeud: lu.noeud || 'royal', deco: lu.deco || ['fleurs', 'feuillage'], ambiance: lu.ambiance || 'boutique',
  };
  const sauver = () => localStorage.setItem(CLE, JSON.stringify(etat));
  const filtre = { sel: 'tout', pays: 'tout', q: '', tri: 'pays' };
  let page = 'catalogue';

  const nbArticles = () => etat.lignes.reduce((a, l) => a + l.qte, 0);
  const sousTotal = () => etat.lignes.reduce((a, l) => a + l.qte * PAR_PID[l.pid].prix, 0);
  const emb = () => EMBALLAGES.find(x => x.id === etat.emballage);
  const total = () => sousTotal() + (etat.lignes.length ? emb().prix : 0);
  const articlesVisuels = () => etat.lignes.flatMap(l => { const x = PAR_PID[l.pid]; return Array(l.qte).fill({ pid: l.pid, saveur: l.saveur, img: x.p.img, emoji: x.p.emoji || '🍬', nom: x.p.nom, marque: x.p.marque || '' }); });
  const drapeaux = () => [...new Set(etat.lignes.map(l => PAR_PID[l.pid].e.drapeau))];

  function ajouter(pid, saveur, qte = 1) {
    const x = PAR_PID[pid]; if (!x) return;
    const l = etat.lignes.find(l => l.pid === pid && l.saveur === saveur);
    if (l) l.qte += qte; else etat.lignes.push({ pid, saveur, qte });
    sauver(); majCompteurs(); son?.pop();
    glou?.manger();
    const capa = emb().capacite;
    glou?.dire(nbArticles() > capa
      ? `Oups, ton ${emb().nom.toLowerCase()} déborde (${nbArticles()} articles pour ${capa} places). On choisit un plus grand emballage ?`
      : ['Miam, bon choix !', 'Hop, dans le panier !', 'Ça, c’est du voyage !', 'Excellent goût !'][Math.floor(Math.random() * 4)] + ` ${x.p.nom} ${x.e.drapeau}`,
      { humeur: null, duree: 3800, actions: [{ label: '🛒 Voir le panier', fn: () => ouvrirTiroir() }, { label: '🎨 Emballer', fn: () => ouvrir('atelier') }] });
    if (page === 'catalogue') rendreCatalogue(); else if (page === 'atelier') rendreAtelier();
    rendreTiroir();
  }
  function changerQte(i, d) {
    const l = etat.lignes[i]; if (!l) return;
    l.qte += d; if (l.qte <= 0) etat.lignes.splice(i, 1);
    sauver(); majCompteurs(); rendreTiroir();
    if (page === 'atelier') rendreAtelier(); else if (page === 'catalogue') rendreCatalogue();
  }
  function majCompteurs() {
    document.querySelectorAll('[data-compte-panier]').forEach(n => { n.textContent = nbArticles(); n.classList.toggle('plein', nbArticles() > 0); n.classList.remove('bond'); void n.offsetWidth; n.classList.add('bond'); });
    document.querySelectorAll('[data-total-panier]').forEach(n => { n.textContent = argent(total()); });
  }

  /* ----- Structure de la page ----- */
  racine.innerHTML = `
    <header class="bq-tete">
      <button class="bq-retour" data-bq-fermer>← Le globe</button>
      <a class="bq-marque" href="#boutique" data-bq-page="catalogue"><img src="images/logo.png" alt=""><span>La boutique<br><small>du P’tit Glouton</small></span></a>
      <nav class="bq-onglets" aria-label="Boutique">
        <button data-bq-page="catalogue">🍬 Catalogue</button>
        <button data-bq-page="atelier">🎨 Atelier d’emballage</button>
      </nav>
      <button class="bq-panier-btn" data-bq-tiroir>🛒 <span class="bq-badge" data-compte-panier>0</span><span class="bq-total" data-total-panier></span></button>
    </header>
    <main class="bq-contenu"></main>
    <footer class="bq-pied">
      <div><strong>Le P’tit Glouton</strong><br>${echap(adresse)}<br>Rimouski (Québec)</div>
      <div>Commande en ligne, <strong>paiement et cueillette en boutique</strong>.<br>Prix indicatifs, taxes en sus. Disponibilité selon les arrivages.</div>
      <div><button class="bq-lien" data-bq-page="catalogue">Catalogue</button> · <button class="bq-lien" data-bq-page="atelier">Emballages</button> · <button class="bq-lien" data-bq-fermer>Explorer le globe</button></div>
    </footer>`;
  const contenu = racine.querySelector('.bq-contenu');

  /* ----- Catalogue ----- */
  function produitsFiltres() {
    const q = filtre.q.trim().toLowerCase();
    let l = PRODUITS.filter(x => (filtre.sel === 'tout' || x.e.selection === filtre.sel) && (filtre.pays === 'tout' || x.e.id === filtre.pays)
      && (!q || [x.p.nom, x.p.marque, x.e.pays, ...(x.p.saveurs || [])].join(' ').toLowerCase().includes(q)));
    if (filtre.tri === 'prix') l = [...l].sort((a, b) => a.prix - b.prix);
    if (filtre.tri === 'prix-') l = [...l].sort((a, b) => b.prix - a.prix);
    if (filtre.tri === 'nom') l = [...l].sort((a, b) => a.p.nom.localeCompare(b.p.nom, 'fr'));
    return l;
  }
  function carte(x) {
    const dans = etat.lignes.filter(l => l.pid === x.pid).reduce((a, l) => a + l.qte, 0);
    const sav = x.p.saveurs || [];
    return `<article class="bq-carte" style="--c:${selections[x.e.selection].couleur}">
      <div class="bq-visuel">${x.p.img ? `<img src="${x.p.img}" alt="${echap(x.p.nom)}" loading="lazy">` : `<span>${x.p.emoji || '🍬'}</span>`}
        <button class="bq-pays" data-bq-pays="${x.e.id}" title="Voir tous les produits : ${echap(x.e.pays)}">${x.e.drapeau} ${echap(x.e.pays)}</button></div>
      <div class="bq-infos">
        <small class="bq-marque-p">${echap(x.p.marque)}</small>
        <h3>${echap(x.p.nom)}</h3>
        ${x.p.format ? `<p class="bq-format">${echap(x.p.format)}</p>` : ''}
        ${sav.length > 1 ? `<label class="bq-saveur"><span>Saveur</span><select data-saveur="${x.pid}">${['Assortiment', ...sav].map(s => `<option>${echap(s)}</option>`).join('')}</select></label>` : ''}
        <div class="bq-achat"><strong class="bq-prix">${argent(x.prix)}</strong>
          <button class="bq-ajouter" data-ajouter="${x.pid}">${dans ? `✓ ${dans} · Encore` : '＋ Ajouter'}</button></div>
      </div></article>`;
  }
  function rendreCatalogue() {
    const l = produitsFiltres();
    const paysDispo = escales.filter(e => e.produits.length && (filtre.sel === 'tout' || e.selection === filtre.sel));
    let grille;
    if (filtre.tri === 'pays') {
      const groupes = escales.map(e => ({ e, items: l.filter(x => x.e === e) })).filter(g => g.items.length);
      grille = groupes.map(g => `<section class="bq-groupe" style="--c:${selections[g.e.selection].couleur}">
        <header><span class="bq-g-drapeau">${g.e.drapeau}</span><div><h2>${echap(g.e.pays)}</h2><p>${echap(g.e.titre)}</p></div>
          <button class="bq-histoire" data-bq-histoire="${g.e.id}">📖 L’histoire</button></header>
        <div class="bq-grille">${g.items.map(carte).join('')}</div></section>`).join('');
    } else grille = `<div class="bq-grille">${l.map(carte).join('')}</div>`;
    contenu.innerHTML = `
      <section class="bq-hero">
        <div><p class="bq-sur">Boutique en ligne · Rimouski</p>
        <h1>Le monde entier, à croquer.</h1>
        <p>${PRODUITS.length} gourmandises de ${new Set(PRODUITS.map(x => x.e.id)).size} escales. Remplissez votre panier, choisissez l’emballage, et passez le chercher en boutique.</p>
        <div class="bq-hero-actions"><button class="btn btn-or" data-bq-page="atelier">🎨 Composer un cadeau</button><button class="btn bq-btn-clair" data-bq-surprise>✨ Panier surprise</button></div></div>
        <div class="bq-hero-emb">${EMBALLAGES.map((m, i) => `<span style="--i:${i}">${m.emoji}</span>`).join('')}</div>
      </section>
      <div class="bq-filtres">
        <input type="search" class="bq-recherche" placeholder="Rechercher un bonbon, une marque, une saveur…" value="${echap(filtre.q)}" aria-label="Rechercher">
        <div class="bq-chips">${[['tout', 'Tout le monde', '#7B3F1E'], ...ORDRE_SEL.map(k => [k, selections[k].nom.replace(/^(Le |La |L’|Les )/, ''), selections[k].couleur])].map(([k, n, c]) => `<button class="bq-chip ${filtre.sel === k ? 'on' : ''}" data-bq-sel="${k}" style="--c:${c}">${echap(n)}</button>`).join('')}</div>
        <div class="bq-pays-liste">${[['tout', '🌍', 'Tous les pays'], ...paysDispo.map(e => [e.id, e.drapeau, e.pays])].map(([k, d, n]) => `<button class="bq-pchip ${filtre.pays === k ? 'on' : ''}" data-bq-pays="${k}" title="${echap(n)}">${d} <span>${echap(n)}</span></button>`).join('')}</div>
        <label class="bq-tri">Trier par <select data-bq-tri>${[['pays', 'Pays'], ['prix', 'Prix croissant'], ['prix-', 'Prix décroissant'], ['nom', 'Nom']].map(([v, n]) => `<option value="${v}" ${filtre.tri === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <span class="bq-resultats">${l.length} produit${l.length > 1 ? 's' : ''}</span>
      </div>
      ${l.length ? grille : '<p class="bq-vide">Aucune gourmandise ne correspond… Essayez un autre mot !</p>'}`;
  }

  /* ----- Atelier d’emballage ----- */
  let vue3d = null, sans3d = false, chargement = null; // la scène 3D reste vivante d’un réglage à l’autre
  const styleActif = st => ['ruban', 'papier', 'motif', 'noeud', 'ambiance'].every(k => st[k] === etat[k]) && [...st.deco].sort().join() === [...etat.deco].sort().join();
  const dessiner = () => {
    const table = racine.querySelector('.at-table'); if (!table) return;
    const items = articlesVisuels(), options = { ruban: etat.ruban, papier: etat.papier, message: etat.message, drapeaux: drapeaux(), stickers: etat.stickers };
    if (vue3d) { table.classList.remove('charge'); vue3d.monter(table); return vue3d.maj({ ...options, type: etat.emballage, nom: emb().nom, items, motif: etat.motif, noeud: etat.noeud, deco: etat.deco, ambiance: etat.ambiance }); }
    if (sans3d) { table.classList.remove('charge'); table.innerHTML = svgEmballage(etat.emballage, items, options); return; }
    chargement ||= import('./emballage3d.js').then(m => document.fonts.ready.then(() => { vue3d = m.creerAtelier3D({ calme, onProduit: p => { son?.pop(); glou?.dire(`${p.nom} ${PAR_PID[p.pid]?.e.drapeau || ''}`, { duree: 2200 }); } }); }))
      .catch(e => { console.warn('Atelier 3D indisponible, dessin de secours :', e); sans3d = true; }).then(() => { if (page === 'atelier') dessiner(); });
  };
  const choix = (liste, actif, attr) => liste.map(([k, a, b]) => `<button class="at-choix ${actif(k) ? 'on' : ''}" data-${attr}="${k}" aria-pressed="${actif(k)}">${b ? `<span>${a}</span> ${b}` : a}</button>`).join('');
  const pastilles = (liste, actif, attr, nom) => liste.map(c => `<button class="at-pastille ${c === actif ? 'on' : ''}" data-${attr}="${c}" style="--p:${c}" aria-label="${nom} ${c}" aria-pressed="${c === actif}"></button>`).join('');
  function rendreAtelier() {
    const m = emb(), n = nbArticles(), trop = n - m.capacite;
    if (!contenu.querySelector('.bq-atelier')) contenu.innerHTML = `<section class="bq-atelier">
      <div class="at-scene">
        <div class="at-cadre"><div class="at-table charge"></div>
          <div class="at-outils"><button data-at-tourner="-1" aria-label="Tourner à gauche">↺</button><button data-at-tourner="1" aria-label="Tourner à droite">↻</button><button data-at-zoom="1" aria-label="Rapprocher">＋</button><button data-at-zoom="-1" aria-label="Éloigner">−</button></div>
          <div class="at-vide-zone"></div></div>
        <div class="at-jauge"></div>
        <p class="at-astuce">Faites glisser pour tourner autour, touchez un paquet pour le faire sauter. Les paquets illustrent la gamme ; la saveur retenue est celle du panier.</p>
      </div>
      <div class="at-reglages"><div class="at-haut"></div>
        <h3>Petit mot sur l’étiquette</h3><textarea class="at-message" maxlength="70" rows="2" placeholder="Bon voyage gourmand, Léa !">${echap(etat.message)}</textarea>
        <div class="at-bas"></div></div></section>`;
    const q = c => contenu.querySelector(c);
    q('.at-vide-zone').innerHTML = n ? '' : `<div class="at-vide"><p>Votre ${m.nom.toLowerCase()} est encore vide.</p><button class="btn btn-or" data-bq-page="catalogue">🍬 Choisir des produits</button> <button class="btn bq-btn-clair" data-bq-surprise>✨ Remplir pour moi</button></div>`;
    q('.at-jauge').className = `at-jauge ${trop > 0 ? 'trop' : ''}`;
    q('.at-jauge').innerHTML = `<span style="width:${Math.min(100, n / m.capacite * 100)}%"></span><em>${n} / ${m.capacite} places${trop > 0 ? ` · ${trop} article${trop > 1 ? 's' : ''} ne rentre${trop > 1 ? 'nt' : ''} pas : choisissez un plus grand emballage` : ''}</em>`;
    q('.at-haut').innerHTML = `<p class="bq-sur">Atelier d’emballage</p>
      <h1>Comment voulez-vous l’offrir ?</h1>
      <div class="at-emballages">${EMBALLAGES.map(x => `<button class="at-emb ${x.id === m.id ? 'on' : ''}" data-emballage="${x.id}"><span class="at-emb-e">${x.emoji}</span><strong>${x.nom}</strong><small>${x.capacite} places · ${argent(x.prix)}</small></button>`).join('')}</div>
      <p class="at-desc">${echap(m.texte)}</p>
      <h3>Un style tout prêt</h3><div class="at-styles">${STYLES.map((st, i) => `<button class="at-style ${styleActif(st) ? 'on' : ''}" data-at-style="${i}" style="--r:${st.ruban};--p:${st.papier}"><i></i>${st.nom}</button>`).join('')}</div>
      <h3>Ruban et nœud</h3><div class="at-couleurs">${pastilles(RUBANS, etat.ruban, 'ruban', 'Ruban')}</div><div class="at-liste">${choix(NOEUDS, k => k === etat.noeud, 'at-noeud')}</div>
      <h3>Papier</h3><div class="at-couleurs">${pastilles(PAPIERS, etat.papier, 'papier', 'Papier')}</div><div class="at-liste">${choix(MOTIFS, k => k === etat.motif, 'at-motif')}</div>
      <h3>Décorations</h3><div class="at-liste">${choix(DECOS, k => etat.deco.includes(k), 'at-deco')}<button class="at-choix ${etat.stickers ? 'on' : ''}" data-at-drapeaux aria-pressed="${etat.stickers}"><span>${drapeaux()[0] || '🏳️'}</span> Drapeaux des pays</button></div>
      <h3>Décor</h3><div class="at-liste">${choix(AMBIANCES, k => k === etat.ambiance, 'at-ambiance')}</div>`;
    q('.at-bas').innerHTML = `<div class="at-recap"><span>${n} article${n > 1 ? 's' : ''}</span><span>${argent(sousTotal())}</span><span>${echap(m.nom)}, décorations comprises</span><span>${n ? argent(m.prix) : '—'}</span><strong>Total</strong><strong>${argent(total())}</strong></div>
      <div class="at-actions"><button class="btn btn-or" data-bq-tiroir>🛒 Voir le panier</button><button class="btn bq-btn-clair" data-bq-photo>📷 Enregistrer l’image</button></div>`;
    dessiner();
  }

  /* ----- Tiroir du panier ----- */
  let bon = false;
  function rendreTiroir() {
    const m = emb();
    if (bon && etat.lignes.length) {
      const num = 'PG-' + (Date.now() % 100000).toString().padStart(5, '0');
      tiroir.innerHTML = `<div class="ti-tete"><h2>🧾 Bon de commande</h2><button class="fermer" data-ti-fermer aria-label="Fermer">×</button></div>
        <div class="ti-bon" id="bon-commande">
          <p class="ti-num">N° ${num} · ${new Date().toLocaleDateString('fr-CA', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          <ul>${etat.lignes.map(l => { const x = PAR_PID[l.pid]; return `<li><span>${l.qte} × ${x.e.drapeau} ${echap(x.p.nom)}${l.saveur && l.saveur !== 'Assortiment' ? ` (${echap(l.saveur)})` : ''}</span><span>${argent(l.qte * x.prix)}</span></li>`; }).join('')}
            <li><span>${m.emoji} ${echap(m.nom)} · ruban et papier de soie</span><span>${argent(m.prix)}</span></li></ul>
          ${etat.message ? `<p class="ti-mot">Étiquette : « ${echap(etat.message)} »</p>` : ''}
          <p class="ti-total"><span>Total estimé</span><strong>${argent(total())}</strong></p>
          <p class="ti-note">Présentez ce bon (ou son numéro) en boutique : nous préparons votre emballage, et vous réglez sur place.<br><strong>${echap(adresse)}, Rimouski</strong></p>
        </div>
        <div class="ti-actions"><button class="btn btn-or" data-ti-imprimer>🖨️ Imprimer / PDF</button><button class="btn bq-btn-clair" data-ti-copier>📋 Copier</button><button class="bq-lien" data-ti-retour>← Modifier le panier</button><span class="ti-ok" role="status"></span></div>`;
      return;
    }
    bon = false;
    tiroir.innerHTML = `<div class="ti-tete"><h2>🛒 Mon panier</h2><button class="fermer" data-ti-fermer aria-label="Fermer">×</button></div>
      ${etat.lignes.length ? `<ul class="ti-lignes">${etat.lignes.map((l, i) => { const x = PAR_PID[l.pid]; return `<li>
        <div class="ti-img">${x.p.img ? `<img src="${x.p.img}" alt="">` : `<span>${x.p.emoji || '🍬'}</span>`}</div>
        <div class="ti-nom"><strong>${echap(x.p.nom)}</strong><small>${x.e.drapeau} ${echap(x.e.pays)}${l.saveur && l.saveur !== 'Assortiment' ? ` · ${echap(l.saveur)}` : ''}</small><small>${argent(x.prix)} l’unité</small></div>
        <div class="ti-qte"><button data-qte="${i}" data-d="-1" aria-label="Retirer un">−</button><span>${l.qte}</span><button data-qte="${i}" data-d="1" aria-label="Ajouter un">+</button></div>
        <strong class="ti-prix">${argent(l.qte * x.prix)}</strong></li>`; }).join('')}</ul>
        <button class="ti-emb" data-bq-page="atelier"><span>${m.emoji}</span><span><strong>${echap(m.nom)}</strong><small>${nbArticles()} / ${m.capacite} places · changer l’emballage</small></span><strong>${argent(m.prix)}</strong></button>
        <div class="ti-totaux"><span>Sous-total</span><span>${argent(sousTotal())}</span><span>Emballage</span><span>${argent(m.prix)}</span><strong>Total</strong><strong>${argent(total())}</strong></div>
        <p class="ti-note">Prix indicatifs, taxes en sus. Paiement et cueillette en boutique.</p>
        <div class="ti-actions"><button class="btn btn-or" data-ti-bon>🧾 Réserver ma commande</button><button class="btn bq-btn-clair" data-bq-page="atelier">🎨 Voir l’emballage</button><button class="bq-lien" data-ti-vider>Vider le panier</button></div>`
      : `<div class="ti-vide"><span>🧺</span><p>Votre panier est vide… Glou a faim !</p><button class="btn btn-or" data-bq-page="catalogue">🍬 Parcourir le catalogue</button></div>`}`;
  }
  function ouvrirTiroir() { rendreTiroir(); tiroir.hidden = false; requestAnimationFrame(() => tiroir.classList.add('ouvert')); }
  function fermerTiroir() { tiroir.classList.remove('ouvert'); setTimeout(() => { tiroir.hidden = true; bon = false; }, 300); }

  function surprise() {
    const capa = emb().capacite, choix = [...PRODUITS].sort(() => Math.random() - .5).slice(0, Math.min(6, capa));
    for (const x of choix) { const l = etat.lignes.find(l => l.pid === x.pid); if (l) l.qte++; else etat.lignes.push({ pid: x.pid, saveur: 'Assortiment', qte: 1 }); }
    sauver(); majCompteurs(); rendreTiroir(); son?.pop();
    glou?.dire(`Voilà un tour du monde surprise : ${[...new Set(choix.map(x => x.e.drapeau))].join(' ')} !`, { humeur: 'saute', duree: 4000 });
    ouvrir('atelier');
  }

  function telecharger(url) { const a = document.createElement('a'); a.download = `ptit-glouton-${etat.emballage}.png`; a.href = url; a.click(); }
  async function photo() {
    if (vue3d) return telecharger(vue3d.photo());
    const svg = racine.querySelector('.emballage-svg'); if (!svg) return;
    const clone = svg.cloneNode(true);
    await Promise.all([...clone.querySelectorAll('image')].map(async im => {
      try { const b = await (await fetch(im.getAttribute('href'))).blob(); im.setAttribute('href', await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); })); } catch { /* image ignorée */ }
    }));
    clone.querySelectorAll('.it').forEach(g => g.removeAttribute('class'));
    clone.setAttribute('width', 1200); clone.setAttribute('height', 1200);
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' }));
    const img = new Image(); img.src = url; await img.decode();
    const c = document.createElement('canvas'); c.width = c.height = 1200;
    const x = c.getContext('2d'); const g = x.createRadialGradient(600, 500, 100, 600, 600, 900); g.addColorStop(0, '#fff8ec'); g.addColorStop(1, '#f1dcb8');
    x.fillStyle = g; x.fillRect(0, 0, 1200, 1200); x.drawImage(img, 0, 0, 1200, 1200);
    URL.revokeObjectURL(url);
    telecharger(c.toDataURL('image/png'));
  }

  function texteBon() {
    const m = emb();
    return ['Commande — Le P’tit Glouton', ...etat.lignes.map(l => { const x = PAR_PID[l.pid]; return `${l.qte} × ${x.p.nom}${l.saveur && l.saveur !== 'Assortiment' ? ` (${l.saveur})` : ''} — ${argent(l.qte * x.prix)}`; }),
      `${m.nom} — ${argent(m.prix)}`, etat.message ? `Étiquette : « ${etat.message} »` : '', `Total estimé : ${argent(total())}`].filter(Boolean).join('\n');
  }

  /* ----- Navigation ----- */
  function ouvrir(p = 'catalogue', { pays } = {}) {
    page = p; if (p !== 'atelier') vue3d?.arreter();
    document.querySelectorAll('dialog[open]').forEach(d => d.close());
    if (pays) { filtre.pays = pays; filtre.sel = 'tout'; filtre.tri = 'pays'; filtre.q = ''; }
    racine.querySelectorAll('[data-bq-page]').forEach(b => b.classList.toggle('on', b.dataset.bqPage === p));
    p === 'atelier' ? rendreAtelier() : rendreCatalogue();
    if (racine.hidden) { racine.hidden = false; requestAnimationFrame(() => racine.classList.add('ouvert')); document.body.classList.add('boutique-ouverte'); }
    racine.scrollTop = 0;
    fermerTiroir();
    history.replaceState(null, '', '#boutique' + (p === 'atelier' ? '-atelier' : ''));
  }
  function fermer() {
    vue3d?.arreter();
    racine.classList.remove('ouvert'); document.body.classList.remove('boutique-ouverte');
    setTimeout(() => { racine.hidden = true; }, 350);
    fermerTiroir();
    history.replaceState(null, '', location.pathname + location.search);
  }

  /* ----- Événements ----- */
  document.addEventListener('click', ev => {
    const t = ev.target;
    const pg = t.closest('[data-bq-page]'); if (pg) { ev.preventDefault(); return ouvrir(pg.dataset.bqPage); }
    if (t.closest('[data-bq-fermer]')) return fermer();
    if (t.closest('[data-bq-tiroir]')) return ouvrirTiroir();
    if (t.closest('[data-bq-surprise]')) return surprise();
    if (t.closest('[data-ti-fermer]')) return fermerTiroir();
    const aj = t.closest('[data-ajouter]');
    if (aj) { const sel = racine.querySelector(`[data-saveur="${aj.dataset.ajouter}"]`) || document.querySelector(`[data-saveur="${aj.dataset.ajouter}"]`); return ajouter(aj.dataset.ajouter, sel?.value || 'Assortiment'); }
    if (!racine.contains(t) && !tiroir.contains(t)) return;
    const sel = t.closest('[data-bq-sel]'); if (sel) { filtre.sel = sel.dataset.bqSel; filtre.pays = 'tout'; return rendreCatalogue(); }
    const pays = t.closest('[data-bq-pays]'); if (pays) { filtre.pays = pays.dataset.bqPays; if (filtre.pays !== 'tout') filtre.tri = 'pays'; rendreCatalogue(); const h = racine.querySelector('.bq-hero'); return racine.scrollTo({ top: h.offsetTop + h.offsetHeight, behavior: 'smooth' }); }
    const hi = t.closest('[data-bq-histoire]'); if (hi) { fermer(); return ouvrirEscale(hi.dataset.bqHistoire); }
    const em = t.closest('[data-emballage]'); if (em) { etat.emballage = em.dataset.emballage; sauver(); majCompteurs(); son?.whoosh(); rendreAtelier(); return rendreTiroir(); }
    const ru = t.closest('[data-ruban]'); if (ru) { etat.ruban = ru.dataset.ruban; sauver(); return rendreAtelier(); }
    const pa = t.closest('[data-papier]'); if (pa) { etat.papier = pa.dataset.papier; sauver(); return rendreAtelier(); }
    const regler = (attr, cle) => { const b = t.closest(`[data-${attr}]`); if (!b) return false; etat[cle] = b.getAttribute(`data-${attr}`); sauver(); son?.pop(); rendreAtelier(); return true; };
    if (regler('at-noeud', 'noeud') || regler('at-motif', 'motif') || regler('at-ambiance', 'ambiance')) return;
    const de = t.closest('[data-at-deco]'); if (de) { const k = de.dataset.atDeco; etat.deco = etat.deco.includes(k) ? etat.deco.filter(d => d !== k) : [...etat.deco, k]; sauver(); son?.pop(); return rendreAtelier(); }
    if (t.closest('[data-at-drapeaux]')) { etat.stickers = !etat.stickers; sauver(); son?.pop(); return rendreAtelier(); }
    const st = t.closest('[data-at-style]'); if (st) { const { nom, ...r } = STYLES[+st.dataset.atStyle]; Object.assign(etat, r, { deco: [...r.deco] }); sauver(); son?.whoosh(); return rendreAtelier(); }
    const to = t.closest('[data-at-tourner]'); if (to) return vue3d?.tourner(+to.dataset.atTourner * .5);
    const zo = t.closest('[data-at-zoom]'); if (zo) return vue3d?.zoomer(+zo.dataset.atZoom);
    if (t.closest('[data-bq-photo]')) return photo();
    const q = t.closest('[data-qte]'); if (q) return changerQte(+q.dataset.qte, +q.dataset.d);
    if (t.closest('[data-ti-vider]')) { etat.lignes = []; sauver(); majCompteurs(); rendreTiroir(); if (page === 'atelier') rendreAtelier(); else rendreCatalogue(); return; }
    if (t.closest('[data-ti-bon]')) { bon = true; son?.tampon(); return rendreTiroir(); }
    if (t.closest('[data-ti-retour]')) { bon = false; return rendreTiroir(); }
    if (t.closest('[data-ti-imprimer]')) { document.body.classList.add('impression-bon'); print(); document.body.classList.remove('impression-bon'); return; }
    if (t.closest('[data-ti-copier]')) navigator.clipboard?.writeText(texteBon()).then(() => { tiroir.querySelector('.ti-ok').textContent = 'Copié !'; });
  });
  racine.addEventListener('input', ev => {
    if (ev.target.matches('.bq-recherche')) {
      filtre.q = ev.target.value; const pos = ev.target.selectionStart;
      rendreCatalogue(); const r = racine.querySelector('.bq-recherche'); r.focus(); r.setSelectionRange(pos, pos);
    }
    if (ev.target.matches('.at-message')) {
      etat.message = ev.target.value; sauver(); dessiner();
      if (sans3d) racine.querySelector('.at-table').classList.add('fige');
    }
  });
  racine.addEventListener('change', ev => {
    if (ev.target.matches('[data-bq-tri]')) { filtre.tri = ev.target.value; rendreCatalogue(); }
  });
  addEventListener('keydown', ev => {
    if (ev.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    if (!tiroir.hidden) fermerTiroir(); else if (!racine.hidden) fermer();
  });

  majCompteurs();
  return { ouvrir, fermer, ouvrirTiroir, ajouter, estOuverte: () => !racine.hidden, prixDe: (id, i) => PAR_PID[`${id}-${i}`]?.prix };
}
