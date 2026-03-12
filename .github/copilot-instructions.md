# Gym Tracking — Instructions Copilot

Ce workspace contient le suivi d'entraînement personnel en salle de sport.

## Contexte utilisateur

- **Objectif principal** : Hypertrophie musculaire
- **Blessures** : Deux luxations épaule droite (2025). L'épaule droite est structurellement plus faible — les exercices de poussée sont gérés avec prudence.
- **Programme** : Push / Pull / Legs (PPL), 2–3 séances/semaine
- **Déficit calorique** : En cours (~3–4 kg restants à perdre à mars 2026)

## Architecture du projet

- `sessions/YYYY/YYYY-MM-DD_type.md` — Une séance par fichier (type = push | pull | legs)
- `data/exercises_data.js` — Historique structuré de tous les exercices (pour le dashboard)
- `dashboard/index.html` — Dashboard visuel de progression par exercice
- `agents/logger.instructions.md` — Instructions pour l'agent de saisie
- `agents/coach.instructions.md` — Instructions pour l'agent conseiller
- `templates/session.md` — Template de création de séance
- `rapport_historique.md` — Bilan narratif de la période juillet 2025 – février 2026

## Format des séances

Chaque fichier de séance suit le format défini dans `templates/session.md`.
Le frontmatter YAML contient `date` (YYYY-MM-DD) et `type` (Push/Pull/Legs).

## Mise à jour des données

Lorsqu'une nouvelle séance est créée, `data/exercises_data.js` doit être mis à jour
pour refléter les nouvelles entrées dans les tableaux `history` de chaque exercice concerné.
