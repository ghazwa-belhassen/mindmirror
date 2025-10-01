const express = require('express');
const router = express.Router();
const { addHumeur, getHumeursByUser } = require('../controllers/humeur.controller');
const protect = require('../middlewares/auth.middleware');
const recommendations = require('../utils/recommendations'); // Import the recommendations data

// POST new mood
router.post('/', protect, addHumeur);

// GET moods for current logged-in user
router.get('/', protect, getHumeursByUser);

// GET last mood + recommendation for logged-in user
router.get('/last', protect, async (req, res) => {
  try {
    const Humeur = require('../models/humeur.model'); // Import here or at top if you prefer
    // Find last mood for the logged-in user, sorted by date descending
    const lastMood = await Humeur.findOne({ utilisateurId: req.user.id }).sort({ date: -1 });

    if (!lastMood) {
      return res.status(404).json({ message: "No mood found for this user." });
    }

    // Get recommendation based on mood level
    const recommendation = recommendations[lastMood.niveau];

    res.json({
      humeur: lastMood,
      recommendation,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
