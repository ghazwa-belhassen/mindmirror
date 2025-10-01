const express = require('express');
const router = express.Router();
const protect = require('../middlewares/auth.middleware');
const { saveData } = require('../controllers/stockage.controller');
router.post('/sauvegarder', protect, saveData);
module.exports = router;
