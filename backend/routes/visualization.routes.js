const express = require('express');
const router = express.Router();
const protect = require('../middlewares/auth.middleware');
const {
    consulterTableauDeBord,
    genererRecommandation
} = require('../controllers/visualization.controller');
// Route to get user's dashboard data
router.get('/:userId', protect, consulterTableauDeBord);
// Route to get user's recommendations
router.get('/:userId/recommandation', protect, genererRecommandation);
module.exports = router;
