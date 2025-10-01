const Stockage = require('../models/stockage.model');
// ➕ Sauvegarder des données
exports.saveData = async (req, res) => {
    try {
        const stockage = new Stockage({
            ...req.body,
            utilisateurId: req.user.id
        });
        await stockage.save();
        res.status(201).json(stockage);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
// 🔍 Obtenir les données stockées de l'utilisateur
exports.getDataByUser = async (req, res) => {
    try {
        const stockage = await Stockage.find({ utilisateurId: req.user.id });
        res.json(stockage);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
