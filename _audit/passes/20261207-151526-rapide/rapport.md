# Rapport d’audit

Projet : `provence-villa-aix-maquette` · 07/12/2026 16:19:32 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **7 échec(s)**
- Passe : `20261207-151526-rapide` · version ?v=1
- Échecs : **7**
- À regarder : **10**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (2), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (7), souris immobile (1), vitesse (1), captures (1)

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre.bloc-ouverture > span.hero-ligne:nth-of-type(2) > em « une piscine, » — avec section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre.bloc-ouverture > span.hero-ligne:nth-of-type(3) « la Provence autour » _(390×844 sansWebgl, 390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### contraste insuffisant (1)

- **contraste insuffisant** — `/` — body#haut > div:nth-of-type(4) > a.bouton.bouton--contour:nth-of-type(1) « Appeler » — 1.91:1 (minimum 4.5:1) _(390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 320×568 sansJs)_

### photo faible affichée en grand (2)

- **photo faible affichée en grand** — `/` — section#avis > figure.media.avis-media > picture > img « Un verre de rosé sur un muret de pierre au soleil  » — grok/soir (4/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — section#avis > figure.media.avis-media > picture > img « Un verre de rosé sur un muret de pierre au soleil  » — grok/soir (4/5, faible, 47 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/` — .bouton--contour — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_

### accessibilité (axe) : scrollable-region-focusable (1)

- **accessibilité (axe) : scrollable-region-focusable** — `/` — .maison-photos — Scrollable region must have keyboard access _(390×844 normal)_

### fluidité (1)

- **fluidité** — `/` — 11 % d'images de plus de 50 ms, tâche la plus longue 235 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

## À regarder

### « à compléter » visible (4)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/tarifs-reservation.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `tarifs-reservation.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 1 de donnees/site.json

### section sans visuel (1)

- **section sans visuel** — `/` — section#semaines « Les semaines Une semaine, au moins Tarifs 2026, à  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### texte de contenu sous 13 px (ordinateur) (4)

- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.escapades-liste.escapades-vues > li.escapade:nth-of-type(1) > figure.media.escapade-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.escapades-liste.escapades-vues > li.escapade:nth-of-type(2) > figure.media.escapade-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.escapades-liste.escapades-vues > li.escapade:nth-of-type(3) > figure.media.escapade-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#avis > figure.media.avis-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2714 ms depuis le premier octet
- Ouverture / (390×844) : 2697 ms depuis le premier octet
- Bords de l’écran : 90 images d’intro, 2 de voile et 24 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1369, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.67 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/ --seulement=fichiers,mesures,fluidite
```
