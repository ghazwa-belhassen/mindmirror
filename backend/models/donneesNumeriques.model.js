const mongoose = require('mongoose');
const donneesSchema = new mongoose.Schema({
    application: { type: String, required: true },
    dureeUtilisation: { type: Number },
    dureeEcran: { type: Number },
    dureeNavigation: { type: Number },
    utilisateurId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur' }
});
module.exports = mongoose.model('DonneesNumeriques', donneesSchema);
