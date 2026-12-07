/* Accueil · « L'heure du bain » : une journée à la maison.
   Ouverture (terrasse) → le matin, la maison → midi, le moment de la piscine (data-moment) → l'après-midi, les escapades
   → le soir, les avis → les semaines → l'appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'terrasse-1280.webp' };

const lit = (c, l, cm, etiquette, i) => html`<li class="lit" style="--l:${l};--i:${i}">
  <span class="lit-plan" aria-hidden="true"><span class="lit-oreillers"></span></span>
  <span class="lit-cote" aria-hidden="true">${cm}</span>
  <span class="lit-nom">${etiquette}</span>
</li>`;

export default (c) => html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-sur bloc-ouverture">${c.t('accueil.hero.sur')}</p>
    <h1 class="hero-titre bloc-ouverture"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span> <span class="hero-ligne"><em>${c.t('accueil.hero.titre2')}</em></span> <span class="hero-ligne">${c.t('accueil.hero.titre3')}</span></h1>
    <p class="hero-intro masque-ecran-bas bloc-ouverture">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions bloc-ouverture">
      ${c.lien('reserver', { ancre: 'demande', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('maison', { classe: 'lien-fleche', texte: c.t('accueil.hero.lien') })}
    </div>
    <p class="hero-info bloc-ouverture" data-info-cle>${c.t('accueil.hero.info')}</p>
  </div>
  <div class="hero-cadre" data-iris-centre>
    ${c.media({ nom: 'terrasse', alt: c.s('accueil.hero.alt'), cadrage: '62% 50%', cadrageMobile: '60% 50%', priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 100vw, 58vw' })}
    <span class="pergola" data-effet="ombre-pergola" data-boucle-css aria-hidden="true"></span>
  </div>
</section>

<section class="maison" id="maison" aria-labelledby="maison-titre">
  <div class="maison-tete">
    <p class="surtitre" data-anime>${c.t('accueil.maison.sur')}</p>
    <h2 id="maison-titre" data-anime="lignes">${c.t('accueil.maison.titre')}</h2>
    <p data-anime>${c.t('accueil.maison.texte')}</p>
    <p data-anime>${c.lien('maison', { classe: 'lien-fleche', texte: c.t('accueil.maison.lien') })}</p>
  </div>
  <div class="lits" data-effet="lits-a-l-echelle">
    <p class="lits-legende">${c.t('accueil.maison.lits')}</p>
    <ul class="lits-liste">
      ${lit(c, 160, '160 × 200', c.t('accueil.maison.lit1'), 0)}
      ${lit(c, 160, '160 × 200', c.t('accueil.maison.lit2'), 1)}
      ${lit(c, 140, '140 × 200', c.t('accueil.maison.lit3'), 2)}
    </ul>
    <p class="lits-pied">${c.t('accueil.maison.communicantes')}</p>
  </div>
  <div class="maison-photos-cadre" tabindex="0" role="region" aria-label="${c.s('accueil.maison.photosAria')}"><ul class="maison-photos" data-anime="cascade">
    <li>${c.media({ nom: 'sejour', alt: c.s('img.sejour'), cadrage: '45% 55%', sizes: '(max-width: 760px) 80vw, 30vw', ratio: '4 / 3' })}</li>
    <li>${c.media({ nom: 'salle-a-manger', alt: c.s('img.salleAManger'), cadrage: '50% 50%', sizes: '(max-width: 760px) 80vw, 30vw', ratio: '4 / 3' })}</li>
    <li>${c.media({ nom: 'chambre-rose', alt: c.s('img.chambreRose'), cadrage: '40% 60%', sizes: '(max-width: 760px) 80vw, 30vw', ratio: '4 / 3' })}</li>
  </ul></div>
</section>

<section class="bassin" id="piscine" data-moment data-scene aria-labelledby="bassin-titre">
  <div class="bassin-collant" data-collant>
    <div class="bassin-eau" data-effet="piscine">
      <canvas class="bassin-canvas" aria-hidden="true"></canvas>
    </div>
    <div class="bassin-plan" aria-hidden="true">
      <span class="bassin-margelle"></span>
      <svg class="bassin-cloture" viewBox="0 0 100 100"><rect class="cloture-trait" x="2" y="2" width="96" height="96" rx="6" pathLength="1"/><rect class="cloture-piquets" x="2" y="2" width="96" height="96" rx="6"/></svg>
      <span class="cote cote--longueur"><span class="cote-trait"></span><span class="cote-valeur">${c.t('accueil.bassin.longueur')}</span></span>
      <span class="cote cote--largeur"><span class="cote-trait"></span><span class="cote-valeur">${c.t('accueil.bassin.largeur')}</span></span>
      <span class="jauge"><span class="jauge-eau"></span><span class="jauge-valeur">${c.t('accueil.bassin.profondeur')}</span></span>
    </div>
    <div class="bassin-cartes">
      <div class="bassin-carte" data-etape="0">
        <p class="surtitre">${c.t('accueil.bassin.sur')}</p>
        <h2 id="bassin-titre">${c.t('accueil.bassin.titre')}</h2>
        <p>${c.t('accueil.bassin.texte1')}</p>
        <p class="bassin-indice"><span class="indice-souris">${c.t('accueil.bassin.indiceSouris')}</span><span class="indice-doigt">${c.t('accueil.bassin.indiceDoigt')}</span></p>
      </div>
      <div class="bassin-carte" data-etape="1">
        <p class="surtitre">${c.t('accueil.bassin.sur2')}</p>
        <p class="bassin-chiffre">${c.t('accueil.bassin.titre2')}</p>
        <p>${c.t('accueil.bassin.texte2')}</p>
      </div>
      <div class="bassin-carte" data-etape="2">
        <p class="surtitre">${c.t('accueil.bassin.sur3')}</p>
        <p class="bassin-chiffre">${c.t('accueil.bassin.titre3')}</p>
        <p>${c.t('accueil.bassin.texte3')}</p>
      </div>
      <div class="bassin-carte bassin-carte--fin" data-etape="3">
        ${c.media({ nom: 'piscine', alt: c.s('img.piscine'), cadrage: '50% 50%', sizes: '(max-width: 760px) 40vw, 24vw', classe: 'bassin-photo', ratio: '4 / 3' })}
        <div>
          <p class="bassin-chiffre">${c.t('accueil.bassin.fin')}</p>
          <p class="bassin-fin-actions">${c.lien('reserver', { classe: 'bouton', texte: c.t('accueil.bassin.action') })}</p>
        </div>
      </div>
    </div>
    <p class="bassin-mention">${c.t('accueil.bassin.mention')}</p>
  </div>
</section>

<section class="escapades" id="escapades" aria-labelledby="escapades-titre">
  <div class="escapades-tete">
    <p class="surtitre" data-anime>${c.t('accueil.escapades.sur')}</p>
    <h2 id="escapades-titre" data-anime="lignes">${c.t('accueil.escapades.titre')}</h2>
    <p data-anime>${c.t('accueil.escapades.texte')}</p>
  </div>
  <ol class="escapades-liste" data-effet="minutes-qui-comptent">
    ${[['aix', 'grok/aix', 15, ''], ['marseille', 'grok/port', 40, ''], ['calanques', 'grok/crique', 45, '40'], ['plusloin', 'lavande', 0, '']].map(([k, img, min, avant], i) => html`<li class="escapade" style="--i:${i}">
      ${c.media({ nom: img, alt: c.s(`accueil.escapades.${k}.alt`), sizes: '(max-width: 760px) 80vw, 24vw', ratio: '3 / 4', classe: 'escapade-media' })}
      <p class="escapade-temps">${min ? html`${avant ? html`<span class="escapade-avant">${avant} ${c.t('accueil.escapades.a')}</span> ` : ''}<span class="escapade-min" data-min="${min}">${min}</span><span class="escapade-unite"> min</span>` : html`<span class="escapade-journee">${c.t('accueil.escapades.journee')}</span>`}</p>
      <h3>${c.t(`accueil.escapades.${k}.nom`)}</h3>
      <p>${c.t(`accueil.escapades.${k}.texte`)}</p>
    </li>`)}
  </ol>
  <p class="escapades-acces" data-anime>${c.t('accueil.escapades.acces')} · ${c.lien('region', { classe: 'lien-fleche', texte: c.t('accueil.escapades.lien') })}</p>
</section>

<section class="avis fond-bassin" id="avis" aria-labelledby="avis-titre">
  <div class="avis-tete">
    <p class="surtitre avis-sur" data-anime><span class="soleil-couchant" data-effet="soleil-couchant" aria-hidden="true"><span class="soleil-disque"></span><span class="soleil-horizon"></span></span>${c.t('accueil.avis.sur')}</p>
    <h2 id="avis-titre" data-anime="lignes">${c.t('accueil.avis.titre')}</h2>
    <p class="avis-note" data-anime><span class="avis-points" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span> ${c.t('accueil.avis.note')}</p>
  </div>
  <ul class="avis-liste" data-anime="cascade">
    <li><blockquote><p>${c.t('accueil.avis.a1')}</p></blockquote></li>
    <li><blockquote><p>${c.t('accueil.avis.a2')}</p></blockquote></li>
    <li><blockquote><p>${c.t('accueil.avis.a3')}</p></blockquote></li>
  </ul>
  ${c.media({ nom: 'grok/soir', alt: c.s('img.soir'), cadrage: '68% 50%', sizes: '(max-width: 760px) 100vw, 40vw', classe: 'avis-media', ratio: '4 / 5', attrs: 'data-fx="parallaxe"' })}
</section>

<section class="semaines" id="semaines" aria-labelledby="semaines-titre">
  <div class="semaines-tete">
    <p class="surtitre" data-anime>${c.t('accueil.semaines.sur')}</p>
    <h2 id="semaines-titre" data-anime="lignes">${c.t('accueil.semaines.titre')}</h2>
    <p data-anime>${c.t('accueil.semaines.texte')}</p>
  </div>
  <ul class="tickets" data-effet="tickets-semaines">
    ${['juin', 'aout', 'octobre'].map((m, i) => html`<li class="ticket" style="--i:${i}">
      <p class="ticket-mois">${c.t(`tarifs.${m}.mois`)}</p>
      <p class="ticket-prix" data-prix>${c.t(`tarifs.${m}.prix`)}</p>
      <p class="ticket-unite">${c.t('tarifs.parSemaine')}</p>
      ${m === 'aout' ? html`<p class="ticket-plus">${c.t('tarifs.aout.deux')}</p>` : ''}
    </li>`)}
  </ul>
  <p class="semaines-pied" data-anime><strong>${c.t('accueil.semaines.saison')}</strong> ${c.t('accueil.semaines.conditions')} ${c.lien('reserver', { classe: 'lien-fleche', texte: c.t('accueil.semaines.lien') })}</p>
</section>

<section class="fin fond-bassin" id="fin" aria-labelledby="fin-titre">
  <img class="fin-logo" src="/assets/images/logo-complet-clair.svg" alt="" width="212" height="262" data-effet="logo-qui-se-dessine">
  <div class="fin-texte">
    <h2 id="fin-titre" data-anime="lignes">${c.t('accueil.fin.titre1')} <em>${c.t('accueil.fin.titre2')}</em></h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p class="fin-actions" data-anime>${c.lien('reserver', { ancre: 'demande', classe: 'bouton bouton--clair', texte: c.t('accueil.fin.action') })}
      <a class="bouton bouton--contour-clair" href="${c.site.contact.whatsapp}" target="_blank" rel="noopener">${c.t('commun.whatsapp')}</a></p>
  </div>
</section>
`;
