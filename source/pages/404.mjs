/* 404 : la page est partie se baigner. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  <div class="intr-image" data-iris-centre>
    ${c.media({ nom: 'grok/page-404', alt: c.s('img.page404'), cadrage: '58% 55%', priorite: true, sizes: '100vw', classe: 'intr-media' })}
    <span class="bouee-ronds" data-effet="bouee" data-boucle-css aria-hidden="true"><i></i><i></i><i></i></span>
  </div>
  <div class="intr-texte">
    <h1 class="bloc-ouverture">${c.t('introuvable.titre')}</h1>
    <p class="bloc-ouverture" data-info-cle>${c.t('introuvable.texte')}</p>
    <p class="bloc-ouverture">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
</section>
`;
