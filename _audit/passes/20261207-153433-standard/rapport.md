# Rapport d’audit

Projet : `provence-villa-aix-maquette` · 07/12/2026 16:50:28 · 16 min · 11 page(s) · audit standard

## Résumé

- Statut : **22 échec(s)**
- Passe : `20261207-153433-standard` · version ?v=1
- Échecs : **22**
- À regarder : **28**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (121), balayage (10), films d’ouverture (6), films de transition (6), bords de l’écran (4), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (8), liens vers la page en cours (10), changements de hauteur (3), fluidité (6), défilement selon l’appareil (5), mouvement (6), effets du plan (7), souris immobile (1), vitesse (10), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261207-151526-rapide | rapide | toutes | toutes | 7 | 10 | 1 | échecs |
| 20261207-152131-rapide-cible | rapide | /la-maison,/la-region,/tarifs-reservation,/contact,/404,/en/ | toutes | 9 | 20 | 1 | échecs |
| **20261207-153433-standard** (celle-ci) | standard | toutes | toutes | 22 | 28 | 1 | échecs |

## Échecs

### textes qui se chevauchent (13)

- **textes qui se chevauchent** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre.bloc-ouverture > span.hero-ligne:nth-of-type(2) > em « une piscine, » — avec section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre.bloc-ouverture > span.hero-ligne:nth-of-type(3) « la Provence autour » _(390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, 390×844 sansWebgl, +3)_
- **textes qui se chevauchent** — `/contact` — figure.acces-figure > div.acces-carte > span.acces-lieu.acces-lieu--rousset:nth-of-type(1) > span « Rousset » — avec figure.acces-figure > div.acces-carte > span.acces-lieu.acces-lieu--tgv:nth-of-type(3) > span « Gare TGV » _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/en` — section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre.bloc-ouverture > span.hero-ligne:nth-of-type(1) « A house, » — avec div.hero-texte:nth-of-type(1) > h1.hero-titre.bloc-ouverture > span.hero-ligne:nth-of-type(2) > em « a pool, » _(390×844 normal, 320×568 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, 390×844 sansWebgl, +3)_
- **textes qui se chevauchent** — `/en` — div.hero-texte:nth-of-type(1) > h1.hero-titre.bloc-ouverture > span.hero-ligne:nth-of-type(2) > em « a pool, » — avec section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre.bloc-ouverture > span.hero-ligne:nth-of-type(3) « Provence all around » _(390×844 normal, 320×568 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, 390×844 sansWebgl, +3)_
- **textes qui se chevauchent** — `/en/contact` — figure.acces-figure > div.acces-carte > span.acces-lieu.acces-lieu--rousset:nth-of-type(1) > span « Rousset » — avec figure.acces-figure > div.acces-carte > span.acces-lieu.acces-lieu--tgv:nth-of-type(3) > span « TGV station » _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/en/tarifs-reservation` — section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-de:nth-of-type(1) « From » — avec section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-prix:nth-of-type(2) « €1,000 » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/en/tarifs-reservation` — section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-prix:nth-of-type(2) « €1,000 » — avec section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-de:nth-of-type(3) « to » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/en/tarifs-reservation` — section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-de:nth-of-type(3) « to » — avec section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-prix:nth-of-type(4) « €2,100 » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/en/tarifs-reservation` — section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-prix:nth-of-type(4) « €2,100 » — avec section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-de:nth-of-type(5) « per week » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/tarifs-reservation` — section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-de:nth-of-type(1) « De » — avec section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-prix:nth-of-type(2) « 1 000 € » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/tarifs-reservation` — section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-prix:nth-of-type(2) « 1 000 € » — avec section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-de:nth-of-type(3) « à » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/tarifs-reservation` — section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-de:nth-of-type(3) « à » — avec section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-prix:nth-of-type(4) « 2 100 € » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/tarifs-reservation` — section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-prix:nth-of-type(4) « 2 100 € » — avec section#debut > div.to-texte:nth-of-type(1) > h1.to-titre.bloc-ouverture > span.to-de:nth-of-type(5) « la semaine » _(1920×1080 normal)_

### texte non traduit (5)

- **texte non traduit** — `/en` — div.conteneur.pied-grille:nth-of-type(1) > div:nth-of-type(2) > p > strong « Rousset, en Provence (13) » — Rousset, en Provence (13) _(390×844 normal, 1366×768 normal)_
- **texte non traduit** — `/en/contact` — div.conteneur.pied-grille:nth-of-type(1) > div:nth-of-type(2) > p > strong « Rousset, en Provence (13) » — Rousset, en Provence (13) _(390×844 normal, 1366×768 normal)_
- **texte non traduit** — `/en/la-maison` — div.conteneur.pied-grille:nth-of-type(1) > div:nth-of-type(2) > p > strong « Rousset, en Provence (13) » — Rousset, en Provence (13) _(390×844 normal, 1366×768 normal)_
- **texte non traduit** — `/en/la-region` — div.conteneur.pied-grille:nth-of-type(1) > div:nth-of-type(2) > p > strong « Rousset, en Provence (13) » — Rousset, en Provence (13) _(390×844 normal, 1366×768 normal)_
- **texte non traduit** — `/en/tarifs-reservation` — div.conteneur.pied-grille:nth-of-type(1) > div:nth-of-type(2) > p > strong « Rousset, en Provence (13) » — Rousset, en Provence (13) _(390×844 normal, 1366×768 normal)_

### débordement horizontal (4)

- **débordement horizontal** — `/` — page large de 402 px — largeurs : 320, 360, 400 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/en` — page large de 403 px — largeurs : 320, 360, 400 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/en/la-maison` — page large de 376 px — largeurs : 320 à 1200 px (11 largeurs) _(balayage 320–1920 normal)_
- **débordement horizontal** — `/la-maison` — page large de 394 px — largeurs : 320 à 1200 px (11 largeurs) _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (4)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/tarifs-reservation.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `tarifs-reservation.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (22)

- **section sans visuel** — `/` — section#semaines « Les semaines Une semaine, au moins Tarifs 2026, à  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#joindre « Trois façons de la joindre WhatsApp Le plus simple » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#question « Une question ? Écrivez quelques mots, Isabelle vou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en` — section#semaines « The weeks One week, at least 2026 rates, for refer » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/contact` — section#joindre « Three ways to reach her WhatsApp The easiest for a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/contact` — section#question « A question? Write a few words and Isabelle will re » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/la-maison` — section#fin « Seven nights at least, six people at most. Ask for » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/la-region` — section#temps-de-route « By driving time From the house, by car, as given b » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/la-region` — section#venir « Getting to the house 30 min By train Aix-en-Proven » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/la-region` — section#fin « Your week in Provence Choose your dates: Isabelle  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/tarifs-reservation` — section#tarifs « Seasonal rates Rates published for the 2026 season » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/tarifs-reservation` — section#calendrier « The 2026 calendar The weeks published for 2026, no » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/tarifs-reservation` — section#conditions « Terms Length of stay 7 nights minimum Check-in and » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/tarifs-reservation` — section#demande « Ask for my dates Three steps, one minute: Isabelle » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/la-maison` — section#fin « Sept nuits au moins, six personnes au plus. Demand » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/la-region` — section#temps-de-route « Par temps de route Depuis la maison, en voiture, d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/la-region` — section#venir « Venir jusqu'à la maison 30 min En train Gare TGV d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/la-region` — section#fin « Votre semaine en Provence Choisissez vos dates : I » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs-reservation` — section#tarifs « Les tarifs de saison Tarifs publiés pour la saison » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs-reservation` — section#calendrier « Le calendrier 2026 Les semaines publiées pour 2026 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs-reservation` — section#conditions « Les conditions Durée 7 nuits minimum Arrivée et dé » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs-reservation` — section#demande « Demander mes dates Trois étapes, une minute : Isab » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/la-maison` — écran différent à la même position après rechargement (4.7 %), voir comparaisons/rechargement-la-maison-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/` — 5 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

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
- Audit standard : étapes lourdes sur /, /la-maison, /tarifs-reservation.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2757 ms depuis le premier octet
- Ouverture /la-maison (1366×768) : 2531 ms depuis le premier octet
- Ouverture /tarifs-reservation (1366×768) : 2581 ms depuis le premier octet
- film de l'ouverture /tarifs-reservation 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2687 ms depuis le premier octet
- Ouverture /la-maison (390×844) : 2525 ms depuis le premier octet
- Ouverture /tarifs-reservation (390×844) : 2613 ms depuis le premier octet
- Bords de l’écran : 289 images d’intro, 6 de voile et 86 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /en : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/la-maison : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/la-region : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/tarifs-reservation : aucune section épinglée ou plein écran.
- Tient dans l'écran /la-maison : aucune section épinglée ou plein écran.
- Tient dans l'écran /la-region : aucune section épinglée ou plein écran.
- Tient dans l'écran /tarifs-reservation : aucune section épinglée ou plein écran.
- Fluidité /la-maison 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité /tarifs-reservation 1366×768 (molette) : 0 % d'images lentes sur 192, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1371, tâche la plus longue 0 ms
- Fluidité /la-maison 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /tarifs-reservation 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /la-maison 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /tarifs-reservation 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /la-maison 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /tarifs-reservation 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse / : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /en : 0.51 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/contact : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/la-maison : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/la-region : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/tarifs-reservation : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /la-maison : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /la-region : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /tarifs-reservation : 0.45 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/contact,/en,/en/contact,/en/la-maison,/en/la-region,/en/tarifs-reservation,/tarifs-reservation,/la-maison --seulement=fichiers,mesures
```
