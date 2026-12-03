// Na9raw les variables d'environnement (.env) awel haja
require('dotenv').config();

const express = require('express');
const connectDB = require('./db/connect');
const userRouter = require('./Routes/userRouter');
const teamRouter = require('./Routes/teamRouter');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware bch Express ya9ra el JSON fi req.body
app.use(express.json());

// Ken wehed b3ath JSON ghalet, nraj3oulou erreur 400 wadhha
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Format JSON invalide.' });
  }
  return next(err);
});

// Narbtou les routes mta3 l'application
app.use('/users', userRouter);
app.use('/teams', teamRouter);

// Route par défaut ken l'URL mahich mawjouda
app.use((req, res) => {
  return res.status(404).json({ message: 'Route non trouvée.' });
});

// Narbtou b MongoDB awlan, w ba3d ncha3lou serveur Express
const startServer = async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Erreur lors du démarrage du serveur :', error.message);
    process.exit(1);
  }
};

startServer();
