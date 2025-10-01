const Humeur = require('../models/humeur.model');
const triggerNotification = require('../utils/notification.helper');

const moodLabels = {
  1: '😞 Very Bad',
  2: '😕 Bad',
  3: '😐 Neutral',
  4: '🙂 Good',
  5: '😄 Great',
};

exports.addHumeur = async (req, res) => {
  try {
    const { niveau } = req.body;

    if (typeof niveau !== 'number' || niveau < 1 || niveau > 5) {
      return res.status(400).json({ message: 'Le champ "niveau" est requis et doit être un nombre entre 1 et 5.' });
    }

    const humeur = new Humeur({
      niveau,
      utilisateurId: req.user.id,
      date: new Date(),
      note: req.body.note || ''
    });

    await humeur.save();

    if (niveau <= 2) {
      await triggerNotification(req.user.id, "Votre humeur semble basse. Essayez un exercice !");
    }

    res.status(201).json(humeur);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de l'ajout de l'humeur" });
  }
};

exports.getHumeursByUser = async (req, res) => {
  try {
    const humeurs = await Humeur.find({ utilisateurId: req.user.id }).sort({ date: -1 });

    const formatted = humeurs.map((h) => ({
      id: h._id,
      niveau: h.niveau,
      label: moodLabels[h.niveau],
      date: h.date,
      note: h.note,
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la récupération des humeurs.' });
  }
};



