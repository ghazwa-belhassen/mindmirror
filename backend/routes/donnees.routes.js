const express = require('express');
const router = express.Router();
const protect = require('../middlewares/auth.middleware'); // this is correct
const { addDonnees, getDonneesByUser } = require('../controllers/donnees.controller');
router.post('/', protect, addDonnees);
router.get('/:userId', protect, getDonneesByUser);
console.log('protect:', typeof protect);
console.log('addDonnees:', typeof addDonnees);
console.log('getDonneesByUser:', typeof getDonneesByUser);
module.exports = router;

