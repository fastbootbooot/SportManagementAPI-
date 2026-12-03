const jwt = require('jsonwebtoken');

// Middleware ythabet mel token JWT 9bal ma y3addi l requête lel controller
const authMiddleware = (req, res, next) => {
  try {
    // Nekhdhou el header Authorization (exemple: "Bearer eyJhbG...")
    const authHeader = req.headers.authorization;

    // Nthabtou eli el header mawjoud w yabda b "Bearer "
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Accès refusé : token manquant ou format invalide.'
      });
    }

    // Nafsllou el kilma "Bearer" w nekhdhou ken el token
    const token = authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json({
        message: 'Accès refusé : token manquant.'
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: 'Erreur serveur : JWT_SECRET manquant.'
      });
    }

    // Nthabtou s7i7 wela ghalet/expiré b jwt.verify()
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Nhotou les infos mta3 l'utilisateur (id) fi req.user
    req.user = decoded;

    // N3addiw lel fonction eli ba3dha (controller)
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Token invalide ou expiré.'
    });
  }
};

module.exports = authMiddleware;
