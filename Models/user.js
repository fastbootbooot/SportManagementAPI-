const mongoose = require('mongoose');

// Schéma mta3 l'utilisateur (inscription w connexion)
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom est obligatoire'],
      trim: true
    },
    email: {
      type: String,
      required: [true, "L'adresse email est obligatoire"],
      unique: true,      // Maynajamch ykoun fama zouz comptes b nafs l'email
      lowercase: true,   // Yethat dima en minuscules
      trim: true
    },
    password: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire']
    }
  },
  {
    // Yzid automatiquement createdAt w updatedAt
    timestamps: true
  }
);

// Exportation mta3 modèle User
module.exports = mongoose.model('User', userSchema);
