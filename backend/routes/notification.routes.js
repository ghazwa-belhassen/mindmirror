const express = require('express');
const router = express.Router();
const protect = require('../middlewares/auth.middleware');
const {
    sendNotification,
    getNotifications
} = require('../controllers/notification.controller');
// ➕ Send notification (admin or system use)
router.post('/', protect, sendNotification);
// 📄 Get user’s notifications
router.get('/:userId', protect, getNotifications);
module.exports = router;
