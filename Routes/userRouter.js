const express = require('express');
const { register, login } = require('../Controllers/userController');

const router = express.Router();

// Routes publiques mta3 l'authentification
router.post('/register', register);
router.post('/login', login);

module.exports = router;
