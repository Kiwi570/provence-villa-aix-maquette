/* Tarifs et réservation : prix en très grand (ouverture), tarifs de saison, semaines 2026 passées au gris, conditions,
   demande de séjour en trois étapes avec récapitulatif (simulée). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'reserver', fichier: 'tarifs-reservation', imagePartage: 'grok/tarifs-1280.webp' };

/* Semaines publiées sur le site actuel (saison 2026) : l'état passé ou à venir est calculé à partir de la date réelle. */
const SEMAINES = [
  ['2026-06-13', '2026-06-20', 'reserve'], ['2026-08-08', '2026-08-15', 'reserve'], ['2026-08-15', '2026-08-22', 'reserve'],
  ['2026-10-17', '2026-10-24', 'libre'], ['2026-10-24', '2026-10-31', 'libre'],
];

export default (c) => html`
<section class="tarifs-ouverture" id="debut">
  <div class="to-texte">
    <p class="surtitre bloc-ouverture">${c.t('reserver.ouverture.sur')}</p>
    <h1 class="to-titre bloc-ouverture"><span class="to-de">${c.t('reserver.ouverture.de')}</span> <span class="to-prix" data-effet="prix-qui-montent" data-vers="1000">${c.t('tarifs.octobre.prix')}</span> <span class="to-de">${c.t('reserver.ouverture.a')}</span> <span class="to-prix" data-effet="prix-qui-montent" data-vers="2100">${c.t('tarifs.aout.prix')}</span> <span class="to-de">${c.t('reserver.ouverture.semaine')}</span></h1>
    <p class="to-note bloc-ouverture">${c.t('reserver.ouverture.note')}</p>
    <div class="to-actions bloc-ouverture">
      <a class="bouton" href="#demande" data-action-principale>${c.t('commun.demander')}</a>
      <p class="to-info" data-info-cle>${c.t('reserver.ouverture.info')}</p>
    </div>
  </div>
  <div class="to-image" data-iris-centre>${c.media({ nom: 'grok/tarifs', alt: c.s('img.tarifs'), cadrage: '74% 42%', priorite: true, sizes: '(max-width: 760px) 100vw, 42vw' })}</div>
</section>

<section class="grille-tarifs" id="tarifs" aria-labelledby="gt-titre">
  <h2 id="gt-titre" data-anime="lignes">${c.t('reserver.tarifs.titre')}</h2>
  <p class="gt-note" data-anime>${c.t('reserver.tarifs.texte')}</p>
  <table class="gt-table" data-anime>
    <thead><tr><th scope="col">${c.t('reserver.tarifs.mois')}</th><th scope="col">${c.t('reserver.tarifs.semaine')}</th><th scope="col">${c.t('reserver.tarifs.deux')}</th></tr></thead>
    <tbody>
      <tr><th scope="row">${c.t('tarifs.juin.mois')}</th><td data-prix>${c.t('tarifs.juin.prix')}</td><td>—</td></tr>
      <tr><th scope="row">${c.t('tarifs.aout.mois')}</th><td data-prix>${c.t('tarifs.aout.prix')}</td><td data-prix>${c.t('reserver.tarifs.aoutDeux')}</td></tr>
      <tr><th scope="row">${c.t('tarifs.octobre.mois')}</th><td data-prix>${c.t('tarifs.octobre.prix')}</td><td>—</td></tr>
    </tbody>
  </table>
  <p class="gt-compris" data-anime>${c.t('reserver.tarifs.compris')}</p>
</section>

<section class="calendrier fond-pierre" id="calendrier" aria-labelledby="cal-titre">
  <div class="cal-tete">
    <h2 id="cal-titre" data-anime="lignes">${c.t('reserver.calendrier.titre')}</h2>
    <p data-anime>${c.t('reserver.calendrier.texte')}</p>
  </div>
  <ul class="cal-semaines" data-effet="semaines-grisees">
    ${SEMAINES.map(([d, f, e], i) => html`<li class="cal-semaine cal-semaine--${e}" data-fin="${f}" style="--i:${i}">
      <p class="cal-dates">${c.t(`reserver.calendrier.s${i + 1}`)}</p>
      <p class="cal-etat"><span class="cal-etat-avant">${c.t(`reserver.calendrier.${e}`)}</span><span class="cal-etat-passee">${c.t('reserver.calendrier.passee')}</span></p>
    </li>`)}
  </ul>
  <p class="cal-2027" data-anime><strong>${c.t('reserver.calendrier.saison')}</strong> ${c.t('reserver.calendrier.saisonTexte')}</p>
</section>

<section class="conditions" id="conditions" aria-labelledby="cond-titre">
  <h2 id="cond-titre" data-anime="lignes">${c.t('reserver.conditions.titre')}</h2>
  <dl class="cond-liste" data-anime="cascade">
    ${['nuits', 'horaires', 'personnes', 'acompte', 'caution', 'menage', 'fumeurs', 'animaux', 'fetes'].map((k) => html`<div><dt>${c.t(`reserver.conditions.${k}.t`)}</dt><dd>${c.t(`reserver.conditions.${k}.d`)}</dd></div>`)}
  </dl>
</section>

<section class="demande fond-bassin" id="demande" aria-labelledby="dem-titre">
  <div class="dem-tete">
    <h2 id="dem-titre" data-anime="lignes">${c.t('reserver.demande.titre')}</h2>
    <p data-anime>${c.t('reserver.demande.texte')}</p>
    <ol class="dem-etapes" aria-label="${c.s('reserver.demande.etapesAria')}">
      <li class="actif" data-pastille="1">${c.t('reserver.demande.e1')}</li><li data-pastille="2">${c.t('reserver.demande.e2')}</li><li data-pastille="3">${c.t('reserver.demande.e3')}</li>
    </ol>
  </div>
  <div class="dem-corps">
    <form class="dem-form formulaire" data-formulaire data-demande action="#" novalidate data-textes="${JSON.stringify({ erreurDates: c.s('reserver.demande.erreurDates'), erreurNuits: c.s('reserver.demande.erreurNuits'), aideDates: c.s('reserver.demande.aideDates'), aidePersonnes: c.s('reserver.demande.aidePersonnes'), erreurPersonnes: c.s('reserver.demande.erreurPersonnes'), tarifVide: c.s('reserver.demande.rTarifVide') })}" data-tarifs="${JSON.stringify({ 6: c.s('tarifs.juin.prix') + ' / ' + c.s('tarifs.parSemaine'), 8: c.s('tarifs.aout.prix') + ' / ' + c.s('tarifs.parSemaine'), 10: c.s('tarifs.octobre.prix') + ' / ' + c.s('tarifs.parSemaine') })}">
      <fieldset class="dem-pas" data-pas="1">
        <legend>${c.t('reserver.demande.e1')}</legend>
        <div class="dem-ligne">
          <div class="champ"><label for="d-arrivee">${c.t('reserver.demande.arrivee')}</label><input id="d-arrivee" name="arrivee" type="date" required></div>
          <div class="champ"><label for="d-depart">${c.t('reserver.demande.depart')}</label><input id="d-depart" name="depart" type="date" required></div>
        </div>
        <p class="dem-aide" data-aide-dates>${c.t('reserver.demande.aideDates')}</p>
        <button type="button" class="bouton" data-suivant>${c.t('reserver.demande.suivant')}</button>
      </fieldset>
      <fieldset class="dem-pas" data-pas="2" hidden>
        <legend>${c.t('reserver.demande.e2')}</legend>
        <div class="dem-ligne">
          <div class="champ"><label for="d-adultes">${c.t('reserver.demande.adultes')}</label><input id="d-adultes" name="adultes" type="number" min="1" max="6" value="2" required></div>
          <div class="champ"><label for="d-enfants">${c.t('reserver.demande.enfants')}</label><input id="d-enfants" name="enfants" type="number" min="0" max="5" value="0"></div>
        </div>
        <p class="dem-aide" data-aide-personnes>${c.t('reserver.demande.aidePersonnes')}</p>
        <div class="dem-nav"><button type="button" class="bouton bouton--contour-clair" data-precedent>${c.t('reserver.demande.precedent')}</button><button type="button" class="bouton" data-suivant>${c.t('reserver.demande.suivant')}</button></div>
      </fieldset>
      <fieldset class="dem-pas" data-pas="3" hidden>
        <legend>${c.t('reserver.demande.e3')}</legend>
        <div class="dem-ligne">
          <div class="champ"><label for="d-prenom">${c.t('reserver.demande.prenom')}</label><input id="d-prenom" name="prenom" autocomplete="given-name" required></div>
          <div class="champ"><label for="d-nom">${c.t('reserver.demande.nom')}</label><input id="d-nom" name="nom" autocomplete="family-name" required></div>
        </div>
        <div class="dem-ligne">
          <div class="champ"><label for="d-email">${c.t('reserver.demande.email')}</label><input id="d-email" name="email" type="email" autocomplete="email" required></div>
          <div class="champ"><label for="d-tel">${c.t('reserver.demande.tel')}</label><input id="d-tel" name="tel" type="tel" autocomplete="tel"></div>
        </div>
        <div class="champ"><label for="d-message">${c.t('reserver.demande.message')}</label><textarea id="d-message" name="message" rows="3"></textarea></div>
        <p class="mention-donnees">${c.t('reserver.demande.donnees')}</p>
        <div class="dem-nav"><button type="button" class="bouton bouton--contour-clair" data-precedent>${c.t('reserver.demande.precedent')}</button><button type="submit" class="bouton">${c.t('reserver.demande.envoyer')}</button></div>
      </fieldset>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
    <aside class="dem-recap" aria-live="polite">
      <p class="dem-recap-titre">${c.t('reserver.demande.recap')}</p>
      <dl>
        <div><dt>${c.t('reserver.demande.rDates')}</dt><dd data-r-dates>—</dd></div>
        <div><dt>${c.t('reserver.demande.rNuits')}</dt><dd data-r-nuits>—</dd></div>
        <div><dt>${c.t('reserver.demande.rPersonnes')}</dt><dd data-r-personnes>2</dd></div>
        <div><dt>${c.t('reserver.demande.rTarif')}</dt><dd data-r-tarif>${c.t('reserver.demande.rTarifVide')}</dd></div>
      </dl>
      <p class="dem-recap-note">${c.t('reserver.demande.recapNote')}</p>
    </aside>
  </div>
</section>
`;
