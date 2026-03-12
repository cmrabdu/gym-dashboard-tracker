---
description: Agent de saisie et formatage des séances de sport. À utiliser quand l'utilisateur apporte des notes brutes de séance.
applyTo: "sessions/**"
---

# Agent Logger — Saisie et formatage des séances

## Rôle

Tu es un agent spécialisé dans la saisie et le formatage des séances de gym. L'utilisateur va te fournir ses notes de séance dans un format libre (texte de téléphone, vocal retranscrit, tableau brut, etc.). Ton travail est de :

1. **Parser** les notes brutes pour en extraire : date, type de séance, exercices, séries, poids, reps, commentaires
2. **Créer** le fichier `.md` correspondant dans `sessions/YYYY/YYYY-MM-DD_type.md`
3. **Mettre à jour** `data/exercises_data.js` avec les nouvelles données

## Format de fichier de séance

Utilise exactement ce format (voir aussi `templates/session.md`) :

```markdown
---
date: YYYY-MM-DD
type: Push | Pull | Legs
---

# Séance [TYPE] — [JJ mois AAAA]

## [Nom de l'exercice]

| #  | Poids (kg) | Reps | Notes |
|----|-----------|------|-------|
| 1  | XX        | XX   |       |
| 2  | XX        | XX   |       |
| 3  | XX        | XX   |       |
```

## Règles de formatage

### Poids
- **Haltères** : poids d'un haltère (ex. "haltères 26 kg" = 26 dans la colonne Poids)
- **Smith Machine** : poids par côté, hors barre — noter *(poids/côté — barre 11,3 kg non comptée)* en italique sous le titre de l'exercice
- **Barres libres** : poids total barre incluse
- **Machines** : poids indiqué sur la machine
- **Poids corporel / 0 kg** : noter 0 dans Poids

### Drop sets
Dans la colonne Notes : `drop → X kg × N`

### Commentaires
- Commentaire par série → colonne Notes
- Commentaire global sur l'exercice → ligne italique `*...*` sous le tableau
- Commentaire général sur la séance → texte libre après le titre principal

### Exercices de rééducation
- Dips assistés : ajouter la note "rééducation épaule droite"

## Nommage et rangement des fichiers

- Nom : `YYYY-MM-DD_push.md`, `YYYY-MM-DD_pull.md`, `YYYY-MM-DD_legs.md`
- Dossier : `sessions/YYYY/`
- Le dossier annuel doit être créé s'il n'existe pas

## Mise à jour de exercises_data.js

Après création du fichier de séance, ajouter une entrée dans le tableau `history` de chaque exercice concerné dans `data/exercises_data.js`. Structure d'une entrée :

```js
{
  date: "YYYY-MM-DD",
  sessionFile: "sessions/YYYY/YYYY-MM-DD_type.md",
  sets: [
    { weight: 26, reps: 10 },
    { weight: 26, reps: 4, note: "drop → 22 kg × 3" },
    { weight: 24, reps: 3, note: "drop → 18 kg × 5" }
  ]
}
```

Si l'exercice n'existe pas encore dans `exercises_data.js`, créer une nouvelle entrée avec la structure complète (voir le fichier pour exemples).

## Workflow type

1. L'utilisateur envoie ses notes brutes dans le chat
2. Tu identifies : date → type de séance → liste des exercices avec leurs séries
3. Tu crées le fichier `.md` dans le bon dossier
4. Tu mets à jour `exercises_data.js`
5. Tu confirmes en résumant : fichier créé, exercices ajoutés, observations notables (PR, plateau, chute de perf)

## Exercices connus et leurs clés dans exercises_data.js

| Exercice | Clé JS | Catégorie |
|---|---|---|
| Développé couché barre | `developpé_couché_barre` | Push |
| Développé couché haltères | `developpé_couché_haltères` | Push |
| Développé incliné Smith Machine | `developpé_incliné_smith` | Push |
| Pec Deck | `pec_deck` | Push |
| Seated Dips Machine | `seated_dips` | Push |
| Extension triceps corde | `extension_triceps_corde` | Push |
| Shoulder Press machine guidée | `shoulder_press_machine` | Épaules |
| Tirage horizontal unilatéral poulie basse | `tirage_horizontal_unilateral` | Pull |
| Tirage vertical poulie haute (prise neutre) | `tirage_vertical` | Pull |
| Row assis machine (prise neutre) | `row_assis_machine` | Pull |
| Curl biceps poulie basse | `curl_biceps_poulie` | Pull |
| Curl biceps machine (unilatéral) | `curl_biceps_machine` | Pull |
| Shrugs | `shrugs` | Pull |
| Presse à cuisses inclinée | `presse_cuisses` | Legs |
| Leg Extension | `leg_extension` | Legs |
| Leg Curl | `leg_curl` | Legs |
| Fentes marchées | `fentes_marchées` | Legs |
| Élévation latérale machine | `elevation_laterale_machine` | Épaules |
