const mongoose = require('mongoose');
const stockageSchema = new mongoose.Schema({
    clefChiffrement: { type: String, required: true },
    humeurId: { type: mongoose.Schema.Types.ObjectId, ref: 'Humeur' },
    utilisateurId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur' }
});
module.exports = mongoose.model('StockageChiffre', stockageSchema);
