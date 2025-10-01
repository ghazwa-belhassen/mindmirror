const Notification = require('../models/notifications.model');
const triggerNotification = async (utilisateurId, message) => {
    const notification = new Notification({
        utilisateurId,
        message,
        date: new Date()
    });
    await notification.save();
};
module.exports = triggerNotification;
