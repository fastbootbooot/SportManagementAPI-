const mongoose = require('mongoose');
const Team = require('../Models/team');

// Fonction simple tetsaraf f les erreurs mta3 Mongoose (400 wala 500)
const handleTeamError = (res, error, defaultMessage) => {
  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Identifiant ou donnée invalide.' });
  }
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: error.message });
  }
  return res.status(500).json({ message: defaultMessage });
};

// 1. Créer une équipe : POST /teams (protégée)
const createTeam = async (req, res) => {
  try {
    // Nekhdhou ken les champs autorisés men req.body
    const { name, sport, city, coach, foundedYear, description } = req.body || {};

    // Nasn3ou équipe jdida b new Team() w nsajlouha b save()
    const team = new Team({ name, sport, city, coach, foundedYear, description });
    const savedTeam = await team.save();

    return res.status(201).json({
      message: 'Équipe créée avec succès.',
      team: savedTeam
    });
  } catch (error) {
    return handleTeamError(res, error, "Erreur serveur lors de la création de l'équipe.");
  }
};

// 2. Afficher toutes les équipes : GET /teams (publique)
const getAllTeams = async (req, res) => {
  try {
    // Njibou les équipes el kol men MongoDB b Team.find()
    const teams = await Team.find();
    return res.status(200).json(teams);
  } catch (error) {
    return res.status(500).json({
      message: 'Erreur serveur lors de la récupération des équipes.'
    });
  }
};

// 3. Afficher une seule équipe par ID : GET /teams/:id (publique)
const getTeam = async (req, res) => {
  try {
    const id = req.params.id;

    // Nthabtou eli l'ID format MongoDB s7i7
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Identifiant d'équipe invalide." });
    }

    // Nlawjou 3al équipe b Team.findById()
    const team = await Team.findById(id);
    if (!team) {
      return res.status(404).json({ message: 'Équipe non trouvée.' });
    }

    return res.status(200).json(team);
  } catch (error) {
    return handleTeamError(res, error, "Erreur serveur lors de la récupération de l'équipe.");
  }
};

// 4. Modifier une équipe : PUT /teams/:id (protégée)
const updateTeam = async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Identifiant d'équipe invalide." });
    }

    // Nekhdhou ken les champs autorisés li b3athhom l'utilisateur
    const { name, sport, city, coach, foundedYear, description } = req.body || {};
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (sport !== undefined) updateData.sport = sport;
    if (city !== undefined) updateData.city = city;
    if (coach !== undefined) updateData.coach = coach;
    if (foundedYear !== undefined) updateData.foundedYear = foundedYear;
    if (description !== undefined) updateData.description = description;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: 'Aucune donnée fournie pour la mise à jour.' });
    }

    // Nbadlou b findByIdAndUpdate() m3a new: true w runValidators: true
    const updatedTeam = await Team.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });

    if (!updatedTeam) {
      return res.status(404).json({ message: 'Équipe non trouvée.' });
    }

    return res.status(200).json({
      message: 'Équipe mise à jour avec succès.',
      team: updatedTeam
    });
  } catch (error) {
    return handleTeamError(res, error, "Erreur serveur lors de la mise à jour de l'équipe.");
  }
};

// 5. Supprimer une équipe : DELETE /teams/:id (protégée)
const deleteTeam = async (req, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Identifiant d'équipe invalide." });
    }

    // Nfaskhou l'équipe b Team.findByIdAndDelete()
    const deletedTeam = await Team.findByIdAndDelete(id);
    if (!deletedTeam) {
      return res.status(404).json({ message: 'Équipe non trouvée.' });
    }

    return res.status(200).json({
      message: 'Équipe supprimée avec succès.'
    });
  } catch (error) {
    return handleTeamError(res, error, "Erreur serveur lors de la suppression de l'équipe.");
  }
};

module.exports = {
  createTeam,
  getAllTeams,
  getTeam,
  updateTeam,
  deleteTeam
};
