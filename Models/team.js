const mongoose = require('mongoose');

// Schéma mta3 l'équipe sportive
const teamSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Le nom de l'équipe est obligatoire"],
      trim: true
    },
    sport: {
      type: String,
      required: [true, 'Le sport est obligatoire'],
      trim: true
    },
    city: {
      type: String,
      required: [true, 'La ville est obligatoire'],
      trim: true
    },
    coach: {
      type: String,
      trim: true
    },
    foundedYear: {
      type: Number,
      validate: {
        // Nthabtou eli l'année (ken mawjouda) entier positif w mayfoutch l'année actuelle
        validator: (value) => {
          if (value === undefined || value === null) {
            return true;
          }
          const currentYear = new Date().getFullYear();
          return Number.isInteger(value) && value > 0 && value <= currentYear;
        },
        message: "L'année de fondation doit être un entier positif et ne pas dépasser l'année actuelle"
      }
    },
    description: {
      type: String,
      trim: true
    }
  },
  {
    // Yzid automatiquement createdAt w updatedAt
    timestamps: true
  }
);

// Exportation mta3 modèle Team
module.exports = mongoose.model('Team', teamSchema);
