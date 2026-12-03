const mongoose = require('mongoose');

// Fonction bch narbtou el serveur b MongoDB Atlas
const connectDB = async (uri) => {
  if (!uri) {
    throw new Error("MONGODB_URI mawejdash f fichier .env");
  }

  // Narbtou b Mongoose 3al base de données
  await mongoose.connect(uri);
  console.log('Connexion à MongoDB réussie');
};

module.exports = connectDB;
