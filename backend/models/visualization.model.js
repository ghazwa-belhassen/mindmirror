const mongoose = require('mongoose');
const visualizationSchema = new mongoose.Schema({
    analyseEmotionnelle: { type: String },
    donneesNumeriquesId: { type: mongoose.Schema.Types.ObjectId, ref: 'DonneesNumeriques' },
    exerciceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exercice' },
    utilisateurId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur' }
});
module.exports = mongoose.model('Visualization', visualizationSchema);
