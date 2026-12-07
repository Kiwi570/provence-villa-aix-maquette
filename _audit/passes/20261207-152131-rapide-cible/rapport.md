# Rapport d’audit

Projet : `provence-villa-aix-maquette` · 07/12/2026 16:32:40 · 11 min · 5 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /la-maison,/la-region,/tarifs-reservation,/contact,/404,/en/

## Résumé

- Statut : **9 échec(s)**
- Passe : `20261207-152131-rapide-cible` · version ?v=1
- Échecs : **9**
- À regarder : **20**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (30), films d’ouverture (8), films de transition (8), bords de l’écran (4), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (4), liens vers la page en cours (4), changements de hauteur (3), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (7), vitesse (4), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261207-151526-rapide | rapide | toutes | toutes | 7 | 10 | 1 | échecs |
| **20261207-152131-rapide-cible** (celle-ci) | rapide | /la-maison,/la-region,/tarifs-reservation,/contact,/404,/en/ | toutes | 9 | 20 | 1 | échecs |

## Échecs

### texte coupé (2)

- **texte coupé** — `/404` — section#debut > div.intr-image:nth-of-type(1) > figure.media.intr-media > figcaption.mention-ia « Illustration générée » — coupé par section#debut > div.intr-image:nth-of-type(1) « Illustration générée » _(844×390 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/contact` — section#acces > figure.acces-carte > span.acces-lieu.acces-lieu--rousset:nth-of-type(1) > span « Rousset » — coupé par section#acces > figure.acces-carte « Rousset Aix-en-Provence Gare TGV Aéroport Marseill » _(320×568 sansJs)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/contact` — section#acces > figure.acces-carte > span.acces-lieu.acces-lieu--marseille:nth-of-type(5) > span « Marseille » — avec section#acces > figure.acces-carte > figcaption « Croquis de l'accès, sans échelle » _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/contact` — section#acces > figure.acces-carte > span.acces-lieu.acces-lieu--tgv:nth-of-type(3) > span « Gare TGV » — avec section#acces > figure.acces-carte > span.acces-lieu.acces-lieu--aeroport:nth-of-type(4) > span « Aéroport » _(320×568 sansJs)_

### accessibilité (axe) : listitem (1)

- **accessibilité (axe) : listitem** — `/la-maison` — .chambres-photos > li:nth-child(1) ; .chambres-photos > li:nth-child(2) ; .chambres-photos > li:nth-child(3) — <li> elements must be contained in a <ul> or <ol> _(390×844 normal, 1366×768 normal)_

### contraste insuffisant (1)

- **contraste insuffisant** — `/la-region` — section#montagnes > figure.croquis > span.croquis-nom.croquis-nom--rousset:nth-of-type(2) « Rousset » — 4.02:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/la-region` — .croquis-nom--rousset — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### section sans effet au défilement (2)

- **section sans effet au défilement** — `/contact` — section#debut.contact-ouverture — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_
- **section sans effet au défilement** — `/la-region` — section#fin.carte-fin — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (4)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/tarifs-reservation.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `tarifs-reservation.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (10)

- **section sans visuel** — `/contact` — section#joindre « Trois façons de la joindre WhatsApp Le plus simple » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#question « Une question ? Écrivez quelques mots, Isabelle vou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/la-maison` — section#fin « Sept nuits au moins, six personnes au plus. Demand » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/la-region` — section#temps-de-route « Par temps de route Depuis la maison, en voiture, d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/la-region` — section#venir « Venir jusqu'à la maison 30 min En train Gare TGV d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/la-region` — section#fin « Votre semaine en Provence Choisissez vos dates : I » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/tarifs-reservation` — section#tarifs « Les tarifs de saison Tarifs publiés pour la saison » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/tarifs-reservation` — section#calendrier « Le calendrier 2026 Les semaines publiées pour 2026 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/tarifs-reservation` — section#conditions « Les conditions Durée 7 nuits minimum Arrivée et dé » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/tarifs-reservation` — section#demande « Demander mes dates Trois étapes, une minute : Isab » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/tarifs-reservation` — section#debut > div.to-texte:nth-of-type(1) > div.to-actions.bloc-ouverture > p.to-info « Saison 2027 : demandez vos dates » _(844×390 normal)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/la-maison` — à 87 ms (différence 34 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/la-maison` — à 74 ms (différence 30 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/contact` — à 71 ms (différence 30 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/la-maison` — écran différent à la même position après rechargement (4.6 %), voir comparaisons/rechargement-la-maison-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/la-maison` — div.vie-rangee — rangee-des-pieces : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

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
- Journal v1 : 8 étape(s) notée(s), 51 min de travail pour 95 min de budget, 31 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /contact, /la-maison, /la-region, /tarifs-reservation.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /contact (1366×768) : 2499 ms depuis le premier octet
- Ouverture /la-maison (1366×768) : 2531 ms depuis le premier octet
- Ouverture /la-region (1366×768) : 2435 ms depuis le premier octet
- Ouverture /tarifs-reservation (1366×768) : 2570 ms depuis le premier octet
- Ouverture /contact (390×844) : 2586 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /la-maison (390×844) : 2516 ms depuis le premier octet
- Ouverture /la-region (390×844) : 2506 ms depuis le premier octet
- Ouverture /tarifs-reservation (390×844) : 2658 ms depuis le premier octet
- film de l'ouverture /tarifs-reservation 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 365 images d’intro, 3 de voile et 89 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /la-maison : aucune section épinglée ou plein écran.
- Tient dans l'écran /la-region : aucune section épinglée ou plein écran.
- Tient dans l'écran /tarifs-reservation : aucune section épinglée ou plein écran.
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 182, tâche la plus longue 0 ms
- Fluidité /la-maison 1366×768 (molette) : 0 % d'images lentes sur 229, tâche la plus longue 63 ms
- Fluidité /la-region 1366×768 (molette) : 0 % d'images lentes sur 248, tâche la plus longue 0 ms
- Fluidité /tarifs-reservation 1366×768 (molette) : 0 % d'images lentes sur 188, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /la-maison 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /la-region 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- Fluidité /tarifs-reservation 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- mouvement /contact 1366×768 : 3 section(s) sur 4 bougent au défilement
- mouvement /la-maison 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /la-region 1366×768 : 5 section(s) sur 6 bougent au défilement
- mouvement /tarifs-reservation 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /contact 390×844 : 3 section(s) sur 4 bougent au défilement
- mouvement /la-maison 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /la-region 390×844 : 5 section(s) sur 6 bougent au défilement
- mouvement /tarifs-reservation 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse /contact : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /la-maison : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /la-region : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /tarifs-reservation : 0.38 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/404,/contact,/la-maison,/la-region --seulement=fichiers,mesures,mouvement
```
