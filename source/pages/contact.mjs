/* Contact : image plein cadre avec carte posée dessus (ouverture), trois façons de joindre Isabelle, accès dessiné
   avec une onde qui part de Rousset, une question en quelques mots (formulaire simulé). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-1280.webp' };

/* Points réels (longitude, latitude) projetés sur le croquis de l'accès. */
const LIEUX = [['rousset', 5.62, 43.483], ['aix', 5.447, 43.529], ['tgv', 5.317, 43.455], ['aeroport', 5.215, 43.439], ['marseille', 5.37, 43.296]];
const X = (lon) => ((lon - 5.12) / (5.75 - 5.12)) * 100;
const Y = (lat) => ((43.6 - lat) / (43.6 - 43.25)) * 100;

export default (c) => html`
<section class="contact-ouverture" id="debut">
  <div class="co-image" data-iris-centre>${c.media({ nom: 'grok/contact', alt: c.s('img.contact'), cadrage: '35% 55%', priorite: true, sizes: '100vw', attrs: 'data-fx="parallaxe"' })}</div>
  <div class="co-carte">
    <p class="surtitre bloc-ouverture">${c.t('contact.ouverture.sur')}</p>
    <h1 class="co-titre bloc-ouverture">${c.t('contact.ouverture.titre')}</h1>
    <p class="bloc-ouverture masque-ecran-bas">${c.t('contact.ouverture.texte')}</p>
    <div class="co-actions bloc-ouverture">
      <a class="bouton" href="${c.site.contact.whatsapp}" target="_blank" rel="noopener" data-action-principale>${c.t('commun.whatsapp')}</a>
      <p class="co-info" data-info-cle>${c.t('contact.ouverture.info')}</p>
    </div>
  </div>
</section>

<section class="moyens" id="joindre" aria-labelledby="moyens-titre">
  <h2 id="moyens-titre" data-anime="lignes">${c.t('contact.moyens.titre')}</h2>
  <ul class="moyens-liste" data-anime="cascade">
    <li><p class="moyen-nom">WhatsApp</p><p>${c.t('contact.moyens.whatsapp')}</p><a class="lien-fleche" href="${c.site.contact.whatsapp}" target="_blank" rel="noopener">${c.t('commun.whatsapp')}</a></li>
    <li><p class="moyen-nom">${c.t('contact.moyens.telNom')}</p><p>${c.t('contact.moyens.tel')}</p><a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></li>
    <li><p class="moyen-nom">${c.t('contact.moyens.emailNom')}</p><p>${c.t('contact.moyens.email')}</p><a class="lien-fleche moyen-email" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></li>
  </ul>
</section>

<section class="acces fond-pierre" id="acces" aria-labelledby="acces-titre">
  <div class="acces-tete">
    <h2 id="acces-titre" data-anime="lignes">${c.t('contact.acces.titre')}</h2>
    <p data-anime>${c.t('contact.acces.texte')}</p>
    <ul class="acces-liste" data-anime="cascade">
      ${['aix', 'tgv', 'marseille', 'aeroport'].map((k) => html`<li><strong>${c.t(`contact.acces.${k}.temps`)}</strong> ${c.t(`contact.acces.${k}.nom`)}</li>`)}
    </ul>
  </div>
  <figure class="acces-figure" data-visuel><div class="acces-carte">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" class="acces-mer"><path d="M0 86 C 10 82, 22 84, 30 88 S 44 92, 52 90 S 62 94, 70 96 L 70 100 L 0 100 Z"/></svg>
    ${LIEUX.map(([k, lon, lat]) => html`<span class="acces-lieu acces-lieu--${k}" style="left:${X(lon).toFixed(1)}%;top:${Y(lat).toFixed(1)}%"><i></i><span>${c.t(`contact.acces.${k}.nom`)}</span></span>`)}
    <span class="acces-onde" data-effet="onde-de-rousset" data-boucle-css style="left:${X(5.62).toFixed(1)}%;top:${Y(43.483).toFixed(1)}%" aria-hidden="true"></span>
    </div>
    <figcaption>${c.t('contact.acces.legende')}</figcaption>
  </figure>
</section>

<section class="question" id="question" aria-labelledby="question-titre">
  <div>
    <h2 id="question-titre" data-anime="lignes">${c.t('contact.question.titre')}</h2>
    <p data-anime>${c.t('contact.question.texte')}</p>
  </div>
  <form class="formulaire question-form" data-formulaire action="#" novalidate data-anime>
    <div class="champ"><label for="q-nom">${c.t('contact.question.nom')}</label><input id="q-nom" name="nom" autocomplete="name" required></div>
    <div class="champ"><label for="q-email">${c.t('reserver.demande.email')}</label><input id="q-email" name="email" type="email" autocomplete="email" required></div>
    <div class="champ"><label for="q-message">${c.t('reserver.demande.message')}</label><textarea id="q-message" name="message" rows="4" required></textarea></div>
    <p class="mention-donnees">${c.t('reserver.demande.donnees')}</p>
    <button type="submit" class="bouton">${c.t('contact.question.envoyer')}</button>
    <p data-message-envoi role="status" tabindex="-1" hidden></p>
  </form>
</section>
`;
