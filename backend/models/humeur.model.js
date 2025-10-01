// models/humeur.model.js
const mongoose = require('mongoose');

const humeurSchema = new mongoose.Schema({
  niveau: {
    type: Number,
    required: true
  },
  utilisateurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Utilisateur',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Humeur', humeurSchema);
