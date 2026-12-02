// Musique d’ambiance générée (Web Audio) et petits bruitages des films.
// Aucun fichier son : tout est synthétisé, avec une gamme différente par région du monde.

const GAMMES = {
  quebec:    [0, 2, 4, 5, 7, 9, 11],   // majeure, air de folklore
  asie:      [0, 2, 4, 7, 9],          // pentatonique
  europe:    [0, 2, 4, 5, 7, 9, 11],   // majeure
  ameriques: [0, 2, 4, 5, 7, 9, 10],   // mixolydienne, festive
  afrique:   [0, 3, 5, 7, 10],         // pentatonique mineure
  insolite:  [0, 2, 4, 6, 8, 10],      // par tons : étrange et rigolo
};
const TONIQUE = { quebec: 60, asie: 62, europe: 60, ameriques: 64, afrique: 57, insolite: 61 };
const freq = n => 440 * Math.pow(2, (n - 69) / 12);

class Son {
  constructor() {
    this.actif = localStorage.getItem('ptit-glouton-son') !== 'non';
    this.ctx = null; this.musique = null;
  }
  init() {
    if (this.ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    this.ctx = new AC();
    this.maitre = this.ctx.createGain(); this.maitre.gain.value = this.actif ? .9 : 0;
    // petit écho doux
    this.echo = this.ctx.createDelay(1); this.echo.delayTime.value = .33;
    const fb = this.ctx.createGain(); fb.gain.value = .32;
    const filtre = this.ctx.createBiquadFilter(); filtre.type = 'lowpass'; filtre.frequency.value = 2600;
    this.echo.connect(fb); fb.connect(filtre); filtre.connect(this.echo); this.echo.connect(this.maitre);
    this.maitre.connect(this.ctx.destination);
    return true;
  }
  basculer(v = !this.actif) {
    this.actif = v;
    localStorage.setItem('ptit-glouton-son', v ? 'oui' : 'non');
    if (this.ctx) this.maitre.gain.setTargetAtTime(v ? .9 : 0, this.ctx.currentTime, .1);
    return v;
  }
  note(f, t, duree, { type = 'sine', vol = .08, echo = true } = {}) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + duree);
    o.connect(g); g.connect(this.maitre); if (echo) g.connect(this.echo);
    o.start(t); o.stop(t + duree + .05);
  }
  demarrerMusique(region) {
    if (!this.init()) return;
    this.ctx.resume?.();
    this.arreterMusique();
    const gamme = GAMMES[region] || GAMMES.europe, base = TONIQUE[region] || 60;
    const accords = [[0, 2, 4], [3, 5, 0], [4, 6, 1], [2, 4, 6]];
    let pas = 0;
    const tempo = .36;
    const degre = (i, oct = 0) => base + gamme[((i % gamme.length) + gamme.length) % gamme.length] + 12 * (Math.floor(i / gamme.length) + oct);
    const tic = () => {
      const t = this.ctx.currentTime + .05;
      const acc = accords[Math.floor(pas / 16) % accords.length];
      if (pas % 16 === 0) acc.forEach(d => this.note(freq(degre(d, -1)), t, tempo * 15, { type: 'triangle', vol: .022, echo: false }));
      if (pas % 2 === 0 || Math.random() < .25) {
        const d = acc[Math.floor(Math.random() * 3)] + (Math.random() < .4 ? 7 : 0) + (Math.random() < .3 ? 1 : 0);
        this.note(freq(degre(d, 1)), t, .9, { vol: .05 });
      }
      if (pas % 4 === 2) this.note(freq(degre(acc[0], 0)), t, .25, { type: 'triangle', vol: .03, echo: false });
      pas++;
    };
    this.musique = setInterval(tic, tempo * 1000);
  }
  arreterMusique() { clearInterval(this.musique); this.musique = null; }

  // Bruitages
  pop() { if (!this.init()) return; const t = this.ctx.currentTime; const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.frequency.setValueAtTime(380, t); o.frequency.exponentialRampToValueAtTime(900, t + .09); g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .14); o.connect(g); g.connect(this.maitre); o.start(t); o.stop(t + .15); }
  whoosh() {
    if (!this.init()) return;
    const t = this.ctx.currentTime, n = this.ctx.sampleRate * .7, b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n);
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2600, t + .6);
    g.gain.value = .16; s.connect(f); f.connect(g); g.connect(this.maitre); s.start(t);
  }
  tampon() { if (!this.init()) return; const t = this.ctx.currentTime; this.note(90, t, .35, { type: 'triangle', vol: .35, echo: false }); this.note(60, t, .45, { vol: .3, echo: false }); }
  bravo() { if (!this.init()) return; const t = this.ctx.currentTime; [72, 76, 79, 84].forEach((n, i) => this.note(freq(n), t + i * .09, .5, { type: 'triangle', vol: .09 })); }
  oups() { if (!this.init()) return; const t = this.ctx.currentTime; [64, 58].forEach((n, i) => this.note(freq(n), t + i * .18, .4, { type: 'triangle', vol: .08, echo: false })); }
}
export const son = new Son();

/* Narration avec la voix du navigateur (facultative) */
export const voix = {
  actif: localStorage.getItem('ptit-glouton-narration') === 'oui',
  disponible: 'speechSynthesis' in window,
  basculer(v = !this.actif) { this.actif = v; localStorage.setItem('ptit-glouton-narration', v ? 'oui' : 'non'); if (!v) this.taire(); return v; },
  trouver(lang) {
    const toutes = speechSynthesis.getVoices();
    return toutes.find(v => v.lang === lang) || toutes.find(v => v.lang.startsWith(lang.slice(0, 2))) || null;
  },
  dire(texte, lang = 'fr-CA', { forcer = false } = {}) {
    if (!this.disponible || (!this.actif && !forcer)) return null;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte);
    const v = this.trouver(lang) || (lang.startsWith('fr') ? this.trouver('fr-FR') : null);
    if (!v && !lang.startsWith('fr')) return null;
    if (v) u.voice = v;
    u.lang = v?.lang || lang; u.rate = 1; u.pitch = 1.05;
    speechSynthesis.speak(u);
    return u;
  },
  parle() { return this.disponible && speechSynthesis.speaking; },
  taire() { if (this.disponible) speechSynthesis.cancel(); },
  pause(v) { if (!this.disponible) return; v ? speechSynthesis.pause() : speechSynthesis.resume(); },
};
if (voix.disponible) speechSynthesis.getVoices();
