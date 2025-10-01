const Notification = require('../models/notifications.model');
// ➕ Envoyer une notification
exports.sendNotification = async (req, res) => {
    try {
        const notif = new Notification({
            ...req.body,
            utilisateurId: req.user.id
        });
        await notif.save();
        res.status(201).json(notif);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
// 🔍 Récupérer les notifications d’un utilisateur
exports.getNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({ utilisateurId: req.user.id });
        res.json(notifications);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
