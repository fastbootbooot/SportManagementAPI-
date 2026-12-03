const express = require('express');
const authMiddleware = require('../Middleware/authMiddleware');
const {
  createTeam,
  getAllTeams,
  getTeam,
  updateTeam,
  deleteTeam
} = require('../Controllers/teamController');

const router = express.Router();

// Routes publiques : kol wehed ynajam ya9ra les équipes
router.get('/', getAllTeams);
router.get('/:id', getTeam);

// Routes protégées : lezem token JWT (authMiddleware)
router.post('/', authMiddleware, createTeam);
router.put('/:id', authMiddleware, updateTeam);
router.delete('/:id', authMiddleware, deleteTeam);

module.exports = router;
