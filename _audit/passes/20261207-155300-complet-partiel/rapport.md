# Rapport d’audit

Projet : `provence-villa-aix-maquette` · 07/12/2026 17:03:28 · 10 min · 11 page(s) · audit complet (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261207-155300-complet-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **28**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (429), balayage (10)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261207-151526-rapide | rapide | toutes | toutes | 7 | 10 | 1 | échecs |
| 20261207-152131-rapide-cible | rapide | /la-maison,/la-region,/tarifs-reservation,/contact,/404,/en/ | toutes | 9 | 20 | 1 | échecs |
| 20261207-153433-standard | standard | toutes | toutes | 22 | 28 | 1 | échecs |
| **20261207-155300-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, ecran | 3 | 28 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-info.bloc-ouverture:nth-of-type(3) « 6 personnes · 3 chambres · piscine 7 × 4 m » _(1000×560 sansJs)_

### texte coupé (2)

- **texte coupé** — `/en/la-maison` — section#vie > div.vie-rangee:nth-of-type(2) > figure.vie-carte:nth-of-type(4) > figcaption « And outside, the garden » — coupé par section#vie « The living spaces A large living room with an open » _(1728×1000 normal, 1728×1000 sansJs, 1728×1000 sansWebgl)_
- **texte coupé** — `/la-maison` — section#vie > div.vie-rangee:nth-of-type(2) > figure.vie-carte:nth-of-type(4) > figcaption « Et dehors, le jardin » — coupé par section#vie « Les pièces de vie Un grand séjour avec cuisine ouv » _(1728×1000 normal, 1728×1000 sansJs, 1728×1000 sansWebgl)_

## À regarder

### « à compléter » visible (4)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/tarifs-reservation.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `tarifs-reservation.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (22)

- **section sans visuel** — `/` — section#semaines « Les semaines Une semaine, au moins Tarifs 2026, à  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#joindre « Trois façons de la joindre WhatsApp Le plus simple » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#question « Une question ? Écrivez quelques mots, Isabelle vou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en` — section#semaines « The weeks One week, at least 2026 rates, for refer » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 1024×768 normal, 768×1024 normal, +33)_
- **section sans visuel** — `/en/contact` — section#joindre « Three ways to reach her WhatsApp The easiest for a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en/contact` — section#question « A question? Write a few words and Isabelle will re » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en/la-maison` — section#fin « Seven nights at least, six people at most. Ask for » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en/la-region` — section#temps-de-route « By driving time From the house, by car, as given b » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en/la-region` — section#venir « Getting to the house 30 min By train Aix-en-Proven » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en/la-region` — section#fin « Your week in Provence Choose your dates: Isabelle  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en/tarifs-reservation` — section#tarifs « Seasonal rates Rates published for the 2026 season » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en/tarifs-reservation` — section#calendrier « The 2026 calendar The weeks published for 2026, no » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en/tarifs-reservation` — section#conditions « Terms Length of stay 7 nights minimum Check-in and » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/en/tarifs-reservation` — section#demande « Ask for my dates Three steps, one minute: Isabelle » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/la-maison` — section#fin « Sept nuits au moins, six personnes au plus. Demand » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/la-region` — section#temps-de-route « Par temps de route Depuis la maison, en voiture, d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/la-region` — section#venir « Venir jusqu'à la maison 30 min En train Gare TGV d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/la-region` — section#fin « Votre semaine en Provence Choisissez vos dates : I » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/tarifs-reservation` — section#tarifs « Les tarifs de saison Tarifs publiés pour la saison » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/tarifs-reservation` — section#calendrier « Le calendrier 2026 Les semaines publiées pour 2026 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/tarifs-reservation` — section#conditions « Les conditions Durée 7 nuits minimum Arrivée et dé » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/tarifs-reservation` — section#demande « Demander mes dates Trois étapes, une minute : Isab » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/en/tarifs-reservation` — section#debut > div.to-texte:nth-of-type(1) > div.to-actions.bloc-ouverture > p.to-info « 2027 season: ask for your dates » _(320×568 normal, 320×568 sansJs, 320×568 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/tarifs-reservation` — section#debut > div.to-texte:nth-of-type(1) > div.to-actions.bloc-ouverture > p.to-info « Saison 2027 : demandez vos dates » _(320×568 normal, 320×568 sansJs, 320×568 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 51 min de travail pour 95 min de budget, 31 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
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

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/en/la-maison,/la-maison --seulement=fichiers,mesures
```
