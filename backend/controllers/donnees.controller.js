const Donnees = require('../models/donneesNumeriques.model');
const triggerNotification = require('../utils/notification.helper');
// ➕ Ajouter données numériques
exports.addDonnees = async (req, res) => {
    try {
        const donnees = new Donnees({
            ...req.body,
            utilisateurId: req.user.id
        });
        await donnees.save();
        // 🎯 Trigger notifications based on screen time / navigation
        if (donnees.dureeEcran >= 5) {
            await triggerNotification(req.user.id, "Vous avez passé beaucoup de temps devant l'écran. Une pause serait bénéfique !");
        }
        if (donnees.dureeNavigation >= 3) {
            await triggerNotification(req.user.id, "Votre navigation est intense aujourd'hui. Prenez un moment pour vous recentrer.");
        }
        res.status(201).json(donnees);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
// 🔍 Récupérer les données numériques de l'utilisateur
exports.getDonneesByUser = async (req, res) => {
    try {
        const data = await Donnees.find({ utilisateurId: req.user.id });
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


