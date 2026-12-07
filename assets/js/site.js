/* Provence Villa Aix · effets propres au client. Chaque effet porte data-effet="nom-du-plan".
   Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles, les mesures et la bibliothèque d'effets. */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=1';
import { eauPiscine } from './piscine.js?v=1';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ——— Le moment : la piscine qu'on touche ——— */
function moment() {
  const section = $('.bassin[data-moment]');
  if (!section || !gsap || !ST()) return;
  const collant = $('.bassin-collant', section);
  const eau = $('.bassin-eau', section);
  const canvas = $('.bassin-canvas', section);
  const rect = { l: 0, t: 0, w: 0, h: 0, W: 0, H: 0 };
  const etat = { p: 0 };
  /* Le bassin cible : 7 × 4 à l'horizontale sur ordinateur, debout sur téléphone. Mesuré au chargement et au redimensionnement. */
  function mesurer() {
    const W = collant.clientWidth, H = collant.clientHeight;
    const tel = W <= 760;
    let w, h, l, t;
    if (tel) {
      const haut = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 64) + 70;
      const bas = H * 0.40;
      h = Math.max(160, Math.min(H - haut - bas, (W - 150) * 7 / 4));
      w = h * 4 / 7;
      l = (W - w) / 2; t = haut + (H - haut - bas - h) / 2;
    } else {
      const gauche = Math.min(W * 0.30, 400) + 48 + 110;
      const zone = W - gauche - 150;
      w = Math.max(240, Math.min(zone, (H - 260) * 7 / 4));
      h = w * 4 / 7;
      l = gauche + (zone - w) / 2 + 20; t = (H - h) / 2 + 20;
    }
    Object.assign(rect, { l, t, w, h, W, H });
    collant.style.setProperty('--pl', `${l}px`); collant.style.setProperty('--pt', `${t}px`);
    collant.style.setProperty('--pw', `${w}px`); collant.style.setProperty('--ph', `${h}px`);
    /* La clôture se dessine dans un repère en pixels réels : pathLength et épaisseurs restent justes. */
    const svg = section.querySelector('.bassin-cloture');
    if (svg) {
      const cw = w + 92, ch = h + 92;
      svg.setAttribute('viewBox', `0 0 ${cw.toFixed(0)} ${ch.toFixed(0)}`);
      svg.querySelectorAll('rect').forEach((r) => { r.setAttribute('width', (cw - 4).toFixed(0)); r.setAttribute('height', (ch - 4).toFixed(0)); });
    }
  }
  mesurer();
  const clip = (p) => {
    const k = Math.min(1, p);
    const t = rect.t * k, l = rect.l * k, r = (rect.W - rect.l - rect.w) * k, b = (rect.H - rect.t - rect.h) * k;
    return `inset(${t.toFixed(1)}px ${r.toFixed(1)}px ${b.toFixed(1)}px ${l.toFixed(1)}px round ${(10 * k).toFixed(1)}px)`;
  };
  eau.style.clipPath = clip(0);
  const eauGL = eauPiscine(canvas, { zone: () => {
    const k = etat.p; return { l: rect.l * k, t: rect.t * k, w: rect.W - (rect.W - rect.w) * k, h: rect.H - (rect.H - rect.h) * k };
  } });
  if (!eauGL) eau.classList.add('sans-webgl');
  else boucle(canvas, (dt, t) => eauGL.image(dt, t), { lourde: true });

  /* Le doigt ou la souris font des ronds ; le défilement au doigt reste libre (touch-action: pan-y). */
  let dernier = 0;
  const rond = (e, force) => {
    if (!eauGL) return;
    const now = performance.now();
    if (force < 1 && now - dernier < 70) return;
    dernier = now;
    const b = canvas.getBoundingClientRect();
    eauGL.rond(e.clientX - b.left, e.clientY - b.top, force);
  };
  eau.addEventListener('pointermove', (e) => rond(e, 0.55), { passive: true });
  eau.addEventListener('pointerdown', (e) => rond(e, 1.4), { passive: true });

  const marges = $('.bassin-margelle', section), trait = $('.cloture-trait', section), piquets = $('.cloture-piquets', section);
  const coteL = $('.cote--longueur .cote-trait', section), coteH = $('.cote--largeur .cote-trait', section);
  const valeurs = $$('.cote-valeur, .jauge-valeur', section), jauge = $('.jauge-eau', section), mention = $('.bassin-mention', section);
  const plan = $('.bassin-plan', section);
  gsap.set(plan, { opacity: 1 });
  /* Une seule source de vérité : la progression p (0 à 1) de la scène, lue à chaque mise à jour. */
  function rendre(p) {
    const seg = (a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
    const s = seg(0.05, 0.40); const k = s * s * (3 - 2 * s);
    etat.p = k;
    eau.style.clipPath = clip(k);
    marges.style.opacity = seg(0.28, 0.40).toFixed(3);
    const c = seg(0.42, 0.54);
    coteL.style.transform = `scaleX(${c.toFixed(3)})`;
    coteH.style.transform = `scaleY(${c.toFixed(3)})`;
    const j = seg(0.54, 0.66);
    jauge.parentElement.style.opacity = seg(0.50, 0.56).toFixed(3);
    jauge.style.transform = `scaleY(${j.toFixed(3)})`;
    valeurs[0].style.opacity = valeurs[1].style.opacity = c >= 1 ? '1' : '0';
    valeurs[2].style.opacity = j >= 1 ? '1' : '0';
    const f = seg(0.66, 0.80);
    trait.style.strokeDashoffset = (1 - f).toFixed(3);
    piquets.style.opacity = seg(0.76, 0.84).toFixed(3);
    mention.style.opacity = k >= 1 ? '1' : '0';
    const etape = p < 0.40 ? 0 : p < 0.64 ? 1 : p < 0.84 ? 2 : 3;
    if (collant.dataset.etapeActive !== String(etape)) collant.dataset.etapeActive = String(etape);
  }
  const st = ST().create({
    trigger: section, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true,
    onUpdate: (self) => rendre(self.progress),
    onRefresh: (self) => { mesurer(); rendre(self.progress); },
  });
  rendre(st.progress || 0);
  addEventListener('resize', () => { mesurer(); rendre(st.progress || 0); });
}

/* ——— Petites animations ——— */
function litsALEchelle() {
  const lits = $('[data-effet="lits-a-l-echelle"]');
  if (!lits || !ST()) return;
  ST().create({ trigger: lits.closest('section'), start: 'top 70%', onEnter: () => lits.classList.add('lits-poses') });
}
function minutesQuiComptent() {
  const liste = $('[data-effet="minutes-qui-comptent"]');
  if (!liste || !ST() || !gsap) return;
  const nombres = $$('.escapade-min', liste);
  nombres.forEach((n) => { n.textContent = '0'; });
  ST().create({ trigger: liste.closest('section'), start: 'top 65%', onEnter: () => {
    liste.classList.add('escapades-vues');
    nombres.forEach((n, i) => {
      const o = { v: 0 }, fin = +n.dataset.min;
      gsap.to(o, { v: fin, duration: 1.2 + fin / 60, delay: 0.25 + i * 0.12, ease: 'power2.out', onUpdate: () => { n.textContent = String(Math.round(o.v)); } });
    });
  } });
}
function soleilCouchant() {
  const s = $('[data-effet="soleil-couchant"]');
  if (!s || !gsap || !ST()) return;
  gsap.fromTo(s, { '--soleil': '0px' }, { '--soleil': '22px', ease: 'none', scrollTrigger: { trigger: s.closest('section'), start: 'top 80%', end: 'bottom 30%', scrub: true } });
  const points = $$('.avis-points i');
  gsap.fromTo(points, { scale: 0.2 }, { scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(3)', scrollTrigger: { trigger: s.closest('section'), start: 'top 60%' } });
}
function ticketsSemaines() {
  const t = $('[data-effet="tickets-semaines"]');
  if (!t || !ST()) return;
  ST().create({ trigger: t.closest('section'), start: 'top 65%', onEnter: () => t.classList.add('tickets-vus') });
}
function logoQuiSeDessine() {
  const l = $('[data-effet="logo-qui-se-dessine"]');
  if (!l || !gsap) return;
  gsap.fromTo(l, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: l.closest('section'), start: 'top 85%', end: 'center 55%', scrub: true } });
}
function etatFinalPetites() {
  $$('[data-effet="lits-a-l-echelle"]').forEach((e) => e.classList.add('lits-poses'));
  $$('[data-effet="tickets-semaines"]').forEach((e) => e.classList.add('tickets-vus'));
  $$('[data-effet="minutes-qui-comptent"]').forEach((e) => { e.classList.add('escapades-vues'); $$('.escapade-min', e).forEach((n) => { n.textContent = n.dataset.min; }); });
}


/* ——— Pages intérieures ——— */
function ouvrirPremierEcran() {
  $$('[data-effet="mosaique-qui-se-pose"]').forEach((t) => t.classList.add('posee'));
  $$('[data-effet="bandeau-qui-s-ouvre"]').forEach((b) => b.classList.add('ouvert'));
  prixQuiMontent();
}
function prixQuiMontent(final) {
  const prix = $$('[data-effet="prix-qui-montent"]');
  if (!prix.length) return;
  const fmt = new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-GB' : 'fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  prix.forEach((p, i) => {
    const fin = +p.dataset.vers;
    if (final || !gsap) { p.textContent = fmt.format(fin); return; }
    const o = { v: fin * 0.4 };
    gsap.fromTo(p, { y: 18 }, { y: 0, duration: 0.9, delay: 0.1 + i * 0.15, ease: 'power3.out' });
    gsap.to(o, { v: fin, duration: 1.1, delay: 0.1 + i * 0.15, ease: 'power2.out', onUpdate: () => { p.textContent = fmt.format(Math.round(o.v / 10) * 10); }, onComplete: () => { p.textContent = fmt.format(fin); } });
  });
}
function rangeeDesPieces() {
  const r = $('[data-effet="rangee-des-pieces"]');
  if (!r || !gsap || !ST()) return;
  ST().matchMedia({ '(min-width: 761px)': () => {
    const t = gsap.fromTo(r, { x: 0 }, { x: () => -Math.max(0, r.scrollWidth - document.documentElement.clientWidth), ease: 'none',
      scrollTrigger: { trigger: r.closest('section'), start: 'top 80%', end: 'bottom 20%', scrub: true, invalidateOnRefresh: true } });
    return () => t.scrollTrigger && t.scrollTrigger.kill();
  }, '(max-width: 760px)': () => {
    /* Sur téléphone, la rangée défile au doigt : elle glisse en entrant, au défilement. */
    const t = gsap.fromTo(r, { x: 70 }, { x: 0, ease: 'none', scrollTrigger: { trigger: r.closest('section'), start: 'top 90%', end: 'top 30%', scrub: true } });
    return () => t.scrollTrigger && t.scrollTrigger.kill();
  } });
}
function litsCotes() {
  const l = $('[data-effet="lits-cotes"]');
  if (!l || !gsap) return;
  gsap.fromTo(l, { '--trace': 0 }, { '--trace': 1, duration: 1.4, ease: 'power2.inOut', scrollTrigger: { trigger: l.closest('section'), start: 'top 70%' } });
  gsap.fromTo($$('.pl-plan', l), { y: -30, rotate: -3 }, { y: 0, rotate: 0, duration: 0.9, stagger: 0.16, ease: 'back.out(1.6)', scrollTrigger: { trigger: l.closest('section'), start: 'top 70%' } });
}
function iconesTracees() {
  const l = $('[data-effet="icones-tracees"]');
  if (!l || !ST()) return;
  $$('li', l).forEach((li, i) => li.style.setProperty('--i', i));
  ST().create({ trigger: l.closest('section'), start: 'top 70%', onEnter: () => l.classList.add('tracees') });
}
function routeTracee() {
  const r = $('[data-effet="route-tracee"]');
  if (!r || !gsap) return;
  gsap.fromTo(r, { '--route': 0 }, { '--route': 1, ease: 'none', scrollTrigger: { trigger: r, start: 'top 75%', end: 'bottom 60%', scrub: true } });
}
function semainesGrisees() {
  const l = $('[data-effet="semaines-grisees"]');
  if (!l || !ST()) return;
  const auj = new Date().toISOString().slice(0, 10);
  ST().create({ trigger: l.closest('section'), start: 'top 70%', onEnter: () => {
    l.classList.add('vues');
    $$('.cal-semaine', l).forEach((s, i) => { if (s.dataset.fin < auj) setTimeout(() => s.classList.add('passee'), 900 + i * 220); });
  } });
}
function demandeSejour() {
  const f = $('[data-demande]');
  if (!f) return;
  const T = JSON.parse(f.dataset.textes || '{}');
  const pas = $$('[data-pas]', f), pastilles = $$('.dem-etapes li');
  const lang = document.documentElement.lang === 'en' ? 'en-GB' : 'fr-FR';
  const tarifs = JSON.parse(f.dataset.tarifs || '{}');
  const r = (k) => $(`[data-r-${k}]`);
  const nuits = () => {
    const a = f.arrivee.value, d = f.depart.value;
    if (!a || !d) return 0;
    return Math.round((new Date(d) - new Date(a)) / 864e5);
  };
  function maj() {
    const n = nuits();
    const fd = (v) => new Date(v + 'T12:00').toLocaleDateString(lang, { day: 'numeric', month: 'short' });
    r('dates').textContent = f.arrivee.value && f.depart.value ? `${fd(f.arrivee.value)} → ${fd(f.depart.value)}` : '—';
    r('nuits').textContent = n > 0 ? String(n) : '—';
    r('personnes').textContent = String((+f.adultes.value || 0) + (+f.enfants.value || 0));
    const mois = f.arrivee.value ? +f.arrivee.value.slice(5, 7) : 0;
    r('tarif').textContent = tarifs[mois] || T.tarifVide || '—';
  }
  function aller(n) {
    pas.forEach((p) => { p.hidden = +p.dataset.pas !== n; });
    pastilles.forEach((li, i) => li.classList.toggle('actif', i === n - 1));
    const champ = $(`[data-pas="${n}"] input, [data-pas="${n}"] textarea`, f);
    if (champ) champ.focus({ preventScroll: true });
    window.dispatchEvent(new Event('resize'));
  }
  function valider(n) {
    if (n === 1) {
      const aide = $('[data-aide-dates]', f), k = nuits();
      const ok = f.arrivee.value && f.depart.value && k >= 7;
      aide.textContent = !f.arrivee.value || !f.depart.value ? T.erreurDates : k < 7 ? T.erreurNuits : T.aideDates;
      aide.classList.toggle('erreur', !ok);
      f.arrivee.setAttribute('aria-invalid', String(!ok)); f.depart.setAttribute('aria-invalid', String(!ok));
      return ok;
    }
    if (n === 2) {
      const aide = $('[data-aide-personnes]', f), tot = (+f.adultes.value || 0) + (+f.enfants.value || 0);
      const ok = +f.adultes.value >= 1 && tot <= 6;
      aide.textContent = ok ? T.aidePersonnes : T.erreurPersonnes;
      aide.classList.toggle('erreur', !ok);
      return ok;
    }
    return true;
  }
  f.addEventListener('click', (e) => {
    const b = e.target.closest('[data-suivant], [data-precedent]');
    if (!b) return;
    const n = +b.closest('[data-pas]').dataset.pas;
    if (b.hasAttribute('data-suivant')) { if (valider(n)) aller(n + 1); } else aller(n - 1);
  });
  f.addEventListener('input', maj);
  const p = new URLSearchParams(location.search);
  if (p.get('arrivee')) f.arrivee.value = p.get('arrivee');
  maj();
}

demarrer({
  preparer() {
    moment();
    litsALEchelle();
    minutesQuiComptent();
    soleilCouchant();
    ticketsSemaines();
    logoQuiSeDessine();
    rangeeDesPieces();
    litsCotes();
    iconesTracees();
    routeTracee();
    semainesGrisees();
    demandeSejour();
    if (window.__pages) window.__pages.forEach((f) => f({ gsap, ST: ST(), boucle, quand }));
  },
  /* Intro : l'emblème se dessine de gauche à droite, le nom apparaît, puis l'emblème glisse jusqu'à l'objet d'ouverture
     de la page et le panneau s'ouvre en cercle depuis lui (fin vers 2,3 s). */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-logo', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power2.inOut' })
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, 0.3)
      .fromTo('.ouverture-nom, .ouverture-ligne', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.08 }, 0.35)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 0.9);
    versObjet(tl, { a: 1.0 });
    tl.call(ouvrirPremierEcran, null, 1.45);
    const blocs = $$('.bloc-ouverture');
    if (blocs.length) {
      tl.fromTo(blocs, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, onComplete: () => blocs.forEach((b) => b.classList.add('vu')) }, 1.5);
    }
    return tl;
  },
  etatFinal() {
    if (gsap) gsap.set('.bloc-ouverture', { clearProps: 'transform,opacity' });
    $$('.bloc-ouverture').forEach((b) => b.classList.add('vu'));
    etatFinalPetites();
    $$('[data-effet="mosaique-qui-se-pose"]').forEach((t) => t.classList.add('posee'));
    $$('[data-effet="bandeau-qui-s-ouvre"]').forEach((b) => b.classList.add('ouvert'));
    prixQuiMontent(true);
    $$('[data-effet="semaines-grisees"]').forEach((l) => { l.classList.add('vues'); const auj = new Date().toISOString().slice(0, 10); $$('.cal-semaine', l).forEach((x) => { if (x.dataset.fin < auj) x.classList.add('passee'); }); });
    $$('[data-effet="icones-tracees"]').forEach((l) => l.classList.add('tracees'));
  },
  arrivee() {
    if (!gsap) return;
    const blocs = $$('.bloc-ouverture');
    if (blocs.length) gsap.fromTo(blocs, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: 'power3.out', delay: 0.15, onComplete: () => blocs.forEach((b) => b.classList.add('vu')) });
    ouvrirPremierEcran();
  },
});
