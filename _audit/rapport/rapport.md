# Rapport d’audit

Projet : `provence-villa-aix-maquette` · 07/12/2026 17:54:28 · 2 min · 11 page(s) · audit complet (étapes : fichiers, bords)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261207-165224-complet-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), bords de l’écran (11)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261207-151526-rapide | rapide | toutes | toutes | 7 | 10 | 1 | échecs |
| 20261207-152131-rapide-cible | rapide | /la-maison,/la-region,/tarifs-reservation,/contact,/404,/en/ | toutes | 9 | 20 | 1 | échecs |
| 20261207-153433-standard | standard | toutes | toutes | 22 | 28 | 1 | échecs |
| 20261207-155300-complet-partiel | complet | toutes | fichiers, mesures, ecran | 3 | 28 | 0 | échecs |
| 20261207-160349-complet-cible-partiel | complet | /,/en/la-maison,/la-maison | fichiers, mesures | 0 | 7 | 0 | complet |
| 20261207-160719-standard-cible-partiel | standard | /,/en | fichiers, mesures | 0 | 6 | 0 | complet |
| 20261207-160917-standard-cible-partiel | standard | /contact,/en/contact | fichiers, mesures | 0 | 8 | 0 | complet |
| 20261207-161507-complet | complet | toutes | toutes | 0 | 32 | 2 | INCOMPLET |
| **20261207-165224-complet-partiel** (celle-ci) | complet | toutes | fichiers, bords | 0 | 4 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (4)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/tarifs-reservation.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `tarifs-reservation.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 10 étape(s) notée(s), 109 min de travail pour 140 min de budget, 31 min d’attente de l’utilisateur.
- Journal : « audit, regard neuf et corrections » 56 min pour 40 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- bords de l’écran /en/tarifs-reservation 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /la-region 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /tarifs-reservation 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 868 images d’intro, 14 de voile et 244 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
