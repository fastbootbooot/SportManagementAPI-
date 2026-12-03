const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../Models/user');

// Inscription d'un utilisateur : POST /users/register
const register = async (req, res) => {
  try {
    // Nekhdhou les données men req.body
    const { name, email, password } = req.body || {};

    // Nthabtou eli el champs el kol mawjoudin w s7a7
    if (!name || !email || !password || typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        message: 'Veuillez fournir un nom, un email et un mot de passe valides.'
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Nthabtou mel format mta3 l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        message: "Format d'email invalide."
      });
    }

    // Mot de passe lezem minimum 8 caractères w mayfoutch 72 octets (limite mta3 bcrypt)
    if (password.length < 8) {
      return res.status(400).json({
        message: 'Le mot de passe doit contenir au moins 8 caractères.'
      });
    }

    if (Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({
        message: 'Le mot de passe ne doit pas dépasser 72 octets.'
      });
    }

    // Nthabtou ken l'email hedha déja mesta3mel fi MongoDB
    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(409).json({
        message: 'Cette adresse email est déjà utilisée.'
      });
    }

    // Nhachiw el mot de passe b bcrypt (10 salt rounds) 9bal ma nsajlouh
    const hashedPassword = await bcrypt.hash(password, 10);

    // Nasn3ou utilisateur jdid w nsajlouh fi MongoDB
    const user = new User({
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword
    });

    const savedUser = await user.save();

    // Nraj3ou réponse 201 men ghir ma nwarriw el password
    return res.status(201).json({
      message: 'Utilisateur créé avec succès.',
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
        createdAt: savedUser.createdAt
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Cette adresse email est déjà utilisée.'
      });
    }

    return res.status(500).json({
      message: "Erreur interne du serveur lors de l'inscription."
    });
  }
};

// Connexion d'un utilisateur : POST /users/login
const login = async (req, res) => {
  try {
    // Nekhdhou email w password men req.body
    const { email, password } = req.body || {};

    if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        message: "Veuillez fournir l'email et le mot de passe."
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Nlawjou 3al utilisateur b l'email mta3ou
    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return res.status(401).json({
        message: 'Email ou mot de passe incorrect.'
      });
    }

    // N9arnou el mot de passe eli dakhlou b eli msajel (hash) fi MongoDB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        message: 'Email ou mot de passe incorrect.'
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: 'Erreur serveur : JWT_SECRET manquant.'
      });
    }

    // Nasn3ou token JWT fih ken l'id mta3 l'utilisateur
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );

    // Nraj3ou el token w les infos simples (men ghir password)
    return res.status(200).json({
      message: 'Connexion réussie.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Erreur interne du serveur lors de la connexion.'
    });
  }
};

module.exports = {
  register,
  login
};
