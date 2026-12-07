/* La maison : grand titre puis mosaïque des pièces (ouverture), pièces de vie en rangée qui glisse, chambres et lits cotés,
   salles d'eau, ce qui est compris, le dehors, bande de fin courte. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'maison', fichier: 'la-maison', imagePartage: 'salle-a-manger-960.webp' };

const ICONES = {
  clim: '<path d="M6 12h20M10 8v8M22 8v8M8 22c2 2 4 2 6 0s4-2 6 0 4 2 6 0"/>',
  wifi: '<path d="M4 12c7-6 17-6 24 0M8 17c5-4 11-4 16 0M12 22c2.5-2 5.5-2 8 0"/><circle cx="16" cy="26" r="1.6"/>',
  linge: '<path d="M6 10h20v4H6zM6 17h20v4H6zM6 24h20v3H6z"/>',
  menage: '<path d="M10 4l8 14M14 18l-6 10h16l-3-10z"/>',
  parking: '<rect x="6" y="4" width="20" height="24" rx="4"/><path d="M13 22V10h5a4 4 0 010 8h-5"/>',
  tele: '<rect x="4" y="6" width="24" height="16" rx="2"/><path d="M12 27h8M16 22v5"/>',
};

export default (c) => html`
<section class="maison-ouverture" id="debut">
  <div class="mo-texte">
    <p class="surtitre bloc-ouverture">${c.t('maison.ouverture.sur')}</p>
    <h1 class="mo-titre bloc-ouverture">${c.t('maison.ouverture.titre')}</h1>
    <div class="mo-bas bloc-ouverture">
      <p class="masque-ecran-bas">${c.t('maison.ouverture.texte')}</p>
      <div class="mo-actions">
        ${c.lien('reserver', { ancre: 'demande', classe: 'bouton', texte: c.t('commun.demander'), attrs: 'data-action-principale' })}
        <p class="mo-info" data-info-cle>${c.t('maison.ouverture.info')}</p>
      </div>
    </div>
  </div>
  <div class="mo-mosaique">
    <div class="mo-tuile mo-tuile--grande" data-iris-centre data-effet="mosaique-qui-se-pose">${c.media({ nom: 'salle-a-manger', alt: c.s('img.salleAManger'), cadrage: '50% 55%', priorite: true, sizes: '(max-width: 760px) 100vw, 50vw' })}</div>
    <div class="mo-tuile" data-effet="mosaique-qui-se-pose">${c.media({ nom: 'sejour', alt: c.s('img.sejour'), cadrage: '45% 55%', priorite: true, sizes: '(max-width: 760px) 50vw, 25vw' })}</div>
    <div class="mo-tuile" data-effet="mosaique-qui-se-pose">${c.media({ nom: 'piece-de-vie', alt: c.s('img.pieceDeVie'), cadrage: '55% 50%', priorite: true, sizes: '(max-width: 760px) 50vw, 25vw' })}</div>
  </div>
</section>

<section class="vie fond-pierre" id="vie" aria-labelledby="vie-titre">
  <div class="vie-tete">
    <h2 id="vie-titre" data-anime="lignes">${c.t('maison.vie.titre')}</h2>
    <p data-anime>${c.t('maison.vie.texte')}</p>
  </div>
  <div class="vie-rangee" data-galerie data-effet="rangee-des-pieces" tabindex="0" role="region" aria-label="${c.s('maison.vie.titre')}">
    ${[['sejour', 'sejour', '45% 55%'], ['salle-a-manger', 'salleAManger', '50% 50%'], ['piece-de-vie', 'pieceDeVie', '55% 50%'], ['jardin-piscine', 'jardinPiscine', '50% 60%']].map(([n, a, cad]) => html`
    <figure class="vie-carte">${c.media({ nom: n, alt: c.s(`img.${a}`), cadrage: cad, sizes: '(max-width: 760px) 78vw, 34vw', ratio: '4 / 3' })}<figcaption>${c.t(`maison.vie.${a}`)}</figcaption></figure>`)}
  </div>
</section>

<section class="chambres" id="chambres" aria-labelledby="chambres-titre">
  <div class="chambres-tete">
    <h2 id="chambres-titre" data-anime="lignes">${c.t('maison.chambres.titre')}</h2>
    <p data-anime>${c.t('maison.chambres.texte')}</p>
  </div>
  <div class="plan-lits" data-effet="lits-cotes" aria-label="${c.s('maison.chambres.planAria')}" role="img">
    ${[['160', 'lit1'], ['160', 'lit2'], ['140', 'lit3']].map(([l, k], i) => html`<div class="pl-lit" style="--l:${l};--i:${i}">
      <span class="pl-cote pl-cote--l" aria-hidden="true"><span class="pl-trait"></span><span class="pl-val">${l} cm</span></span>
      <span class="pl-plan" aria-hidden="true"><span class="lit-oreillers"></span>${i === 0 ? html`<span class="pl-cote pl-cote--h"><span class="pl-trait"></span><span class="pl-val">200 cm</span></span>` : ''}</span>
      <span class="pl-nom">${c.t(`maison.chambres.${k}`)}</span>
    </div>`)}
  </div>
  <div class="chambres-photos-cadre" tabindex="0" role="region" aria-label="${c.s('maison.chambres.photosAria')}"><ul class="chambres-photos" data-anime="cascade">
    <li>${c.media({ nom: 'chambre-blanche', alt: c.s('img.chambreBlanche'), cadrage: '40% 60%', sizes: '(max-width: 760px) 80vw, 30vw', ratio: '4 / 3' })}</li>
    <li>${c.media({ nom: 'chambre-rose', alt: c.s('img.chambreRose'), cadrage: '40% 60%', sizes: '(max-width: 760px) 80vw, 30vw', ratio: '4 / 3' })}</li>
    <li>${c.media({ nom: 'chambre-fenetre', alt: c.s('img.chambreFenetre'), cadrage: '50% 55%', sizes: '(max-width: 760px) 80vw, 30vw', ratio: '4 / 3' })}</li>
  </ul></div>
</section>

<section class="eaux" id="salles-d-eau" aria-labelledby="eaux-titre">
  ${c.media({ nom: 'salle-de-bain', alt: c.s('img.salleDeBain'), cadrage: '50% 50%', sizes: '(max-width: 760px) 100vw, 45vw', ratio: '4 / 3', attrs: 'data-anime="rideau"' })}
  <div>
    <h2 id="eaux-titre" data-anime="lignes">${c.t('maison.eaux.titre')}</h2>
    <ul class="eaux-liste" data-anime="cascade">
      <li><span class="eaux-n">1</span> ${c.t('maison.eaux.sdb')}</li>
      <li><span class="eaux-n">1</span> ${c.t('maison.eaux.sde')}</li>
      <li><span class="eaux-n">2</span> ${c.t('maison.eaux.wc')}</li>
    </ul>
  </div>
</section>

<section class="compris fond-bassin" id="compris" aria-labelledby="compris-titre">
  ${c.media({ nom: 'grok/linge', alt: c.s('img.linge'), cadrage: '38% 62%', sizes: '(max-width: 760px) 100vw, 40vw', classe: 'compris-media', ratio: '4 / 5', attrs: 'data-fx="parallaxe"' })}
  <div>
    <h2 id="compris-titre" data-anime="lignes">${c.t('maison.compris.titre')}</h2>
    <ul class="compris-liste" data-effet="icones-tracees">
      ${Object.entries(ICONES).map(([k, d], i) => html`<li style="--i:${i}"><svg viewBox="0 0 32 32" aria-hidden="true" class="icone">${brut(d)}</svg>${c.t(`maison.compris.${k}`)}</li>`)}
    </ul>
  </div>
</section>

<section class="dehors" id="dehors" aria-labelledby="dehors-titre">
  <div class="dehors-tete">
    <h2 id="dehors-titre" data-anime="lignes">${c.t('maison.dehors.titre')}</h2>
    <p data-anime>${c.t('maison.dehors.texte')}</p>
    <p data-anime>${c.lien('accueil', { ancre: 'piscine', classe: 'lien-fleche', texte: c.t('maison.dehors.lien') })}</p>
  </div>
  <div class="dehors-photos">
    ${c.media({ nom: 'piscine', alt: c.s('img.piscine'), cadrage: '50% 50%', sizes: '(max-width: 760px) 100vw, 40vw', ratio: '4 / 3', classe: 'dehors-a', attrs: 'data-fx="parallaxe"' })}
    ${c.media({ nom: 'jardin-escalier', alt: c.s('img.jardinEscalier'), cadrage: '60% 55%', sizes: '(max-width: 760px) 60vw, 26vw', ratio: '3 / 4', classe: 'dehors-b', attrs: 'data-fx="vitesse"' })}
  </div>
</section>

<section class="bande-fin fond-pierre" id="fin" aria-labelledby="fin-titre">
  <p class="bande-fin-titre" id="fin-titre" data-anime="mots">${c.t('maison.fin.titre')}</p>
  ${c.lien('reserver', { ancre: 'demande', classe: 'bouton', texte: c.t('commun.demander') })}
</section>
`;
