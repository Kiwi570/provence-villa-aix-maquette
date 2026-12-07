# Provence Villa Aix · maquette

Maquette du site de Provence Villa Aix, maison de vacances avec piscine à Rousset (13), d'après www.provencevillaaix.fr.
Adresse de la maquette : https://provence-villa-aix-maquette.vercel.app

Direction « L'heure du bain » : blanc chaux, pierre, bleu bassin et tuile ; titres en Fraunces, texte en Figtree.
Pages : Accueil, La maison, La région, Tarifs et réservation, Contact, 404 · en français et en anglais (/en/).

Le moment de l'accueil : la piscine qu'on touche. L'eau remplit l'écran et fait des ronds sous le doigt ou la souris, puis se resserre en un bassin dessiné à ses vraies dimensions (7 × 4 m, 1,15 m de fond, clôturé).

## À fournir par la cliente (à compléter)

- Mentions légales : nom ou raison sociale de l'éditeur, adresse, numéro SIRET ou numéro d'enregistrement de meublé de tourisme si la commune l'exige, directeur de la publication.
- Politique de confidentialité (formulaires de demande de dates et de question).
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse publiée par Vercel).
- Assurance et classement éventuel du meublé (étoiles), s'il existe.
- Crédits : les illustrations marquées « Illustration générée » ont été créées par IA (Grok) ; la mention reste sur le site final.

## Retiré ou remplacé faute d'information

- Tarifs et calendrier 2027 : absents du site actuel. Les tarifs 2026 (juin, août, octobre) sont affichés « à titre indicatif », les semaines 2026 sont grisées comme passées, et chaque page invite à « demander vos dates ». À fournir : tarifs et disponibilités 2027 (Tarifs et réservation, Accueil).
- Tarifs des autres mois (avril, mai, juillet, septembre) : à fournir s'ils existent.
- Horaires : le site indique une arrivée à partir de 11 h et un départ avant 11 h ; à confirmer.
- Avis : les trois extraits du site sont repris mot pour mot, sans auteur ; la note 5/5 et les « près de neuf ans » viennent de HomeExchange d'après le site. À fournir : lien vers la page d'avis, prénoms et dates si les hôtes acceptent.
- Attribution des lits aux chambres : le site donne les lits (160, 160, 140) mais pas quelle photo correspond à quelle chambre ; les légendes des photos de chambres restent générales.
- Photos : l'intérieur est photographié en 1 920 px, correct mais sans grand format ; des photos plus lumineuses (séjour, chambres, piscine vue d'en haut, terrasse le soir) amélioreraient nettement le site. Les photos de la région du site actuel (Aix, Marseille, Sainte-Victoire, fontaine avec filigrane 123RF) n'ont pas été reprises.
- Adresse exacte : non publiée sur le site actuel (seulement « Rousset en Provence ») ; à fournir si elle doit apparaître.

## Ce qui est simulé dans la maquette

- Demande de dates en trois étapes (Tarifs et réservation) et formulaire de question (Contact) : rien n'est envoyé.
- Le repère de tarif du récapitulatif reprend les tarifs 2026.

## À la mise en ligne définitive

- Retirer : la balise robots « noindex, nofollow » de chaque page (source/gabarits/commun.mjs) et l'en-tête X-Robots-Tag de vercel.json ; les formulaires simulés (les relier à un vrai envoi) ; les mentions « à compléter » du pied de page ; les phrases d'attente (saison 2027, tarifs indicatifs) une fois les vraies informations fournies.
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette

- Textes : donnees/textes/fr.json et en.json · réglages : donnees/site.json · images : plan-images.json puis le pipeline de la bibliothèque.
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les pages .html à la main).
- Audit : `node _audit/audit.mjs` (rapport dans _audit/rapport/).
