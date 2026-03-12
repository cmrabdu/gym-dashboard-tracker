# 🏋️ Gym Tracker

> Dashboard personnel de progression en salle de sport — PPL / Hypertrophie

![Version](https://img.shields.io/badge/version-1.0.0-6366f1?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-22c55e?style=flat-square)
![Stack](https://img.shields.io/badge/stack-HTML%20%2F%20CSS%20%2F%20JS-f59e0b?style=flat-square)

---

## Présentation

**Gym Tracker** est un système léger de suivi d'entraînement, entièrement en local, sans serveur ni base de données. Conçu pour un usage personnel avec VS Code et GitHub Copilot.

Il repose sur trois composantes :

| Composante | Description |
|---|---|
| 📁 `sessions/` | Un fichier Markdown par séance, horodaté et typé |
| 📊 `data/exercises_data.js` | Historique structuré de chaque exercice (chargé dans le dashboard) |
| 🖥️ `dashboard/` | SPA HTML/CSS/JS — visualisation de la progression |

---

## Dashboard

Ouvrir directement `dashboard/index.html` dans un navigateur — aucun serveur requis.

### Vues disponibles

**Accueil**
- Statistiques globales : séances totales, e1RM PR toutes catégories, streak hebdomadaire en cours
- Heatmap annuelle de présence (navigation 2025 / 2026 / 12 mois glissants)
- 8 dernières séances

**Séances**
- Liste complète filtrable par type (Push / Pull / Legs / Épaules / Bras)
- Détail accordéon par séance avec les séries effectuées

**Exercices**
- Graphique d'évolution sur 3 indicateurs : **e1RM estimé** (Epley), **Charge max**, **Volume**
- Tableau d'historique complet des séries
- 5 stats clés : PR e1RM, e1RM actuel, charge max absolue, nombre de séances, dernière date

### Formule e1RM

L'indicateur principal est le **1RM estimé** calculé par la formule d'Epley :

$$e1RM = w \times \left(1 + \frac{reps}{30}\right)$$

---

## Structure du projet

```
gym-tracker/
├── dashboard/
│   ├── index.html          # SPA principale
│   └── style.css           # Thème clair, CSS variables
├── data/
│   ├── exercises_data.js        # ⚠️ Données privées (ignoré par git)
│   └── exercises_data.example.js # Structure de données à copier
├── sessions/               # ⚠️ Séances privées (ignoré par git)
├── agents/
│   ├── logger.instructions.md  # Agent VS Code — saisie de séance
│   └── coach.instructions.md   # Agent VS Code — conseiller sportif
├── templates/
│   └── session.md          # Template de séance
├── .github/
│   └── copilot-instructions.md # Contexte projet pour GitHub Copilot
├── .gitignore
├── LICENSE
└── README.md
```

---

## Installation / Prise en main

### 1. Cloner le repo

```bash
git clone https://github.com/<votre-username>/gym-tracker.git
cd gym-tracker
```

### 2. Créer votre fichier de données

```bash
cp data/exercises_data.example.js data/exercises_data.js
```

Renseignez `data/exercises_data.js` avec vos exercices et votre historique en suivant la structure documentée dans l'exemple.

### 3. Ouvrir le dashboard

```bash
open dashboard/index.html   # macOS
xdg-open dashboard/index.html  # Linux
```

Ou double-cliquez sur `dashboard/index.html` dans votre explorateur de fichiers.

---

## Agents VS Code (GitHub Copilot)

Le projet inclut deux agents Copilot configurés via les fichiers `.instructions.md` :

### Agent Logger (`agents/logger.instructions.md`)
Utilisé pour saisir une séance rapidement en langage naturel. Génère :
- Le fichier Markdown de séance (format `sessions/YYYY/YYYY-MM-DD_type.md`)  
- La mise à jour correspondante dans `data/exercises_data.js`

**Usage** : Dans VS Code, en mode Agent, donner ses notes de séance brutes.

### Agent Coach (`agents/coach.instructions.md`)
Analyse l'historique et formule des recommandations de progression (plateaux, régressions, priorités musculaires, ajustements de programme).

---

## Format de séance

Chaque séance est un fichier Markdown avec frontmatter YAML :

```markdown
---
date: 2026-01-15
type: Push
---

# Push — 15 janvier 2026

## Développé couché barre

| Série | Charge (kg) | Reps | Note |
|-------|-------------|------|------|
| 1     | 60          | 10   |      |
| 2     | 70          | 6    |      |
| 3     | 60          | 8    |      |
```

---

## Catégories d'entraînement

| Catégorie | Muscles ciblés |
|---|---|
| **Push** | Pectoraux, Épaules, Triceps |
| **Pull** | Dos, Biceps, Trapèzes |
| **Legs** | Quadriceps, Ischio-jambiers, Fessiers, Mollets |
| **Épaules** | Focus deltoïdes (isolation) |
| **Bras** | Biceps et Triceps (isolation) |

---

## Données privées

Les éléments suivants sont exclus du dépôt via `.gitignore` :

- `sessions/` — fichiers de séances individuelles
- `rapport_historique.md` — bilan narratif
- `data/exercises_data.js` — données chiffrées personnelles

Seul `data/exercises_data.example.js` est versionné pour illustrer la structure attendue.

---

## Licence

[MIT](LICENSE) — libre d'utilisation, modification et distribution.
