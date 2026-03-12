// exercises_data.example.js — Fichier exemple de structure des données
// Copiez ce fichier en exercises_data.js et renseignez vos propres historiques.
//
// Structure :
//   GYM_DATA.meta          → métadonnées globales
//   GYM_DATA.exercises     → un objet par exercice, clé = identifiant snake_case
//     .name        string  → nom affiché
//     .category    string  → Push | Pull | Legs | Épaules | Bras
//     .muscle      string  → groupe musculaire principal (affichage)
//     .color       string  → couleur hex pour le graphique
//     .note?       string  → note optionnelle (ex: convention de poids)
//     .history     array   → une entrée par séance
//       .date        string  → ISO 8601 (YYYY-MM-DD)
//       .sessionFile string  → chemin relatif vers le fichier .md de la séance
//       .sets        array   → tableau de séries
//         .weight  number  → charge en kg
//         .reps    number  → répétitions
//         .note?   string  → annotation libre (ex: "drop set")

const GYM_DATA = {

  meta: {
    lastUpdated: "2026-01-01",
    athlete: "PPL | Hypertrophie"
  },

  exercises: {

    // ─── PUSH ──────────────────────────────────────────────────────────

    "developpé_couché_barre": {
      name: "Développé couché barre",
      category: "Push",
      muscle: "Pectoraux",
      color: "#4e79a7",
      history: [
        {
          date: "2026-01-01",
          sessionFile: "sessions/2026/2026-01-01_push.md",
          sets: [
            { weight: 60, reps: 10 },
            { weight: 70, reps: 6 },
            { weight: 60, reps: 8 }
          ]
        }
        // Ajoutez vos séances ici...
      ]
    },

    // ─── PULL ──────────────────────────────────────────────────────────

    "tirage_vertical": {
      name: "Tirage vertical",
      category: "Pull",
      muscle: "Dos",
      color: "#7b3f9e",
      history: [
        {
          date: "2026-01-03",
          sessionFile: "sessions/2026/2026-01-03_pull.md",
          sets: [
            { weight: 50, reps: 12 },
            { weight: 55, reps: 10 },
            { weight: 55, reps: 8 }
          ]
        }
      ]
    },

    // ─── LEGS ──────────────────────────────────────────────────────────

    "presse_cuisses": {
      name: "Presse cuisses",
      category: "Legs",
      muscle: "Quadriceps",
      color: "#e15759",
      history: [
        {
          date: "2026-01-05",
          sessionFile: "sessions/2026/2026-01-05_legs.md",
          sets: [
            { weight: 100, reps: 12 },
            { weight: 120, reps: 10 },
            { weight: 120, reps: 8 }
          ]
        }
      ]
    }

    // Continuez avec vos exercices...
  }
};
