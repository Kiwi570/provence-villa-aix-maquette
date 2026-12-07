/* La région : grand titre puis bandeau de la baie (ouverture), liste par temps de route avec la route qui se trace,
   croquis des deux montagnes, la mer et les collines, venir en train ou en avion, carte de fin. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'region', fichier: 'la-region', imagePartage: 'baie-1280.webp' };

const ETAPES = [
  ['15', '', 'aix'], ['30', '', 'tgv'], ['40', '', 'marseille'], ['45', '40', 'mer'], ['45', '', 'aeroport'], ['', '', 'journee'],
];

export default (c) => html`
<section class="region-ouverture" id="debut">
  <div class="ro-texte">
    <p class="surtitre bloc-ouverture">${c.t('region.ouverture.sur')}</p>
    <h1 class="ro-titre bloc-ouverture">${c.t('region.ouverture.titre')}</h1>
    <div class="ro-bas bloc-ouverture">
      <p class="masque-ecran-bas">${c.t('region.ouverture.texte')}</p>
      ${c.lien('reserver', { ancre: 'demande', classe: 'bouton', texte: c.t('commun.demander'), attrs: 'data-action-principale' })}
      <p class="ro-info" data-info-cle>${c.t('region.ouverture.info')}</p>
    </div>
  </div>
  <div class="ro-bandeau" data-iris-centre data-effet="bandeau-qui-s-ouvre">
    ${c.media({ nom: 'baie', alt: c.s('img.baie'), cadrage: '45% 45%', cadrageMobile: '40% 45%', priorite: true, sizes: '100vw' })}
  </div>
</section>

<section class="route" id="temps-de-route" aria-labelledby="route-titre">
  <div class="route-tete">
    <h2 id="route-titre" data-anime="lignes">${c.t('region.route.titre')}</h2>
    <p data-anime>${c.t('region.route.texte')}</p>
  </div>
  <div class="route-cadre" data-effet="route-tracee">
  <span class="route-fil" aria-hidden="true"><span class="route-fil-plein"></span></span>
  <ol class="route-liste">
    ${ETAPES.map(([min, avant, k]) => html`<li class="route-etape">
      <p class="route-min">${min ? html`${avant ? html`<span class="route-avant">${avant} ${c.t('accueil.escapades.a')}</span> ` : ''}${min}<span class="route-unite"> min</span>` : html`<span class="route-journee">${c.t('accueil.escapades.journee')}</span>`}</p>
      <div><h3>${c.t(`region.route.${k}.nom`)}</h3><p>${c.t(`region.route.${k}.texte`)}</p></div>
    </li>`)}
  </ol>
  </div>
</section>

<section class="montagnes fond-pierre" id="montagnes" aria-labelledby="montagnes-titre">
  <div class="montagnes-tete">
    <h2 id="montagnes-titre" data-anime="lignes">${c.t('region.montagnes.titre')}</h2>
    <p data-anime>${c.t('region.montagnes.texte')}</p>
  </div>
  <figure class="croquis" data-visuel>
    <svg viewBox="0 0 900 360" data-fx="trace" aria-hidden="true">
      <path class="crete" d="M20 150 L120 140 L190 118 L250 96 L300 70 L338 52 L362 60 L392 44 L420 58 L470 80 L540 100 L620 118 L700 132 L880 140" />
      <path class="crete crete--loin" d="M20 300 L140 290 L230 276 L300 258 L360 236 L410 224 L460 232 L520 226 L580 240 L660 262 L760 280 L880 290" />
      <path class="route-croquis" d="M440 186 C 470 200, 500 196, 530 192" />
    </svg>
    <span class="croquis-point" style="left:48.5%;top:52%"><span class="croquis-onde" data-boucle-css></span></span>
    <span class="croquis-nom croquis-nom--rousset" style="left:51%;top:47%">Rousset</span>
    <span class="croquis-nom" style="left:36%;top:4%">Sainte-Victoire</span>
    <span class="croquis-nom" style="left:42%;top:72%">Sainte-Baume</span>
    <figcaption>${c.t('region.montagnes.legende')}</figcaption>
  </figure>
</section>

<section class="paysages" id="paysages" aria-labelledby="paysages-titre">
  <h2 id="paysages-titre" class="visuellement-cache">${c.t('region.paysages.titre')}</h2>
  <article class="paysage">
    ${c.media({ nom: 'grok/crique', alt: c.s('accueil.escapades.calanques.alt'), cadrage: '50% 55%', sizes: '(max-width: 760px) 100vw, 48vw', ratio: '4 / 3', attrs: 'data-fx="parallaxe"' })}
    <h3 data-anime>${c.t('region.paysages.mer')}</h3>
    <p data-anime>${c.t('region.paysages.merTexte')}</p>
  </article>
  <article class="paysage paysage--decale">
    ${c.media({ nom: 'lavande', alt: c.s('accueil.escapades.plusloin.alt'), cadrage: '50% 50%', sizes: '(max-width: 760px) 100vw, 48vw', ratio: '4 / 3', attrs: 'data-fx="parallaxe"' })}
    <h3 data-anime>${c.t('region.paysages.collines')}</h3>
    <p data-anime>${c.t('region.paysages.collinesTexte')}</p>
  </article>
</section>

<section class="venir fond-bassin" id="venir" aria-labelledby="venir-titre">
  <h2 id="venir-titre" data-anime="lignes">${c.t('region.venir.titre')}</h2>
  <ul class="venir-liste" data-anime="cascade">
    <li><p class="venir-min">30<span> min</span></p><h3>${c.t('region.venir.train')}</h3><p>${c.t('region.venir.trainTexte')}</p></li>
    <li><p class="venir-min">45<span> min</span></p><h3>${c.t('region.venir.avion')}</h3><p>${c.t('region.venir.avionTexte')}</p></li>
    <li><p class="venir-min">P</p><h3>${c.t('region.venir.voiture')}</h3><p>${c.t('region.venir.voitureTexte')}</p></li>
  </ul>
</section>

<section class="carte-fin" id="fin" aria-labelledby="fin-titre">
  <div class="carte-fin-boite">
    <p class="carte-fin-titre" id="fin-titre" data-anime="mots">${c.t('region.fin.titre')}</p>
    <p>${c.t('region.fin.texte')}</p>
    ${c.lien('reserver', { classe: 'bouton', texte: c.t('region.fin.action') })}
  </div>
</section>
`;
