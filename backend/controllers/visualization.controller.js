const Visualization = require('../models/visualization.model');

// ➕ Create a visualization
exports.createVisualization = async (req, res) => {
    try {
        const visualization = new Visualization({
            ...req.body,
            utilisateurId: req.user.id
        });
        await visualization.save();
        res.status(201).json(visualization);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// 🔍 Get visualizations for the user
exports.getVisualizationsByUser = async (req, res) => {
    try {
        const visualizations = await Visualization.find({ utilisateurId: req.user.id });
        res.json(visualizations);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 📊 Get dashboard data for the user
exports.consulterTableauDeBord = async (req, res) => {
    try {
        // Example: just fetching user's visualizations for now
        const visualizations = await Visualization.find({ utilisateurId: req.user.id });
        // You can add extra logic here to summarize or process data
        res.json({ dashboardData: visualizations });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 🤖 Generate recommendations for the user
exports.genererRecommandation = async (req, res) => {
    try {
        // Example dummy recommendations (replace with your logic)
        const recommendations = [
            "Essayez de faire une pause toutes les heures.",
            "Augmentez votre activité physique quotidienne.",
            "Assurez-vous d'avoir un sommeil suffisant."
        ];
        res.json({ recommendations });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
