const express = require('express');
const router = express.Router();
const protect = require('../middlewares/auth.middleware');
const permit = require('../middlewares/role.middleware');
const {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} = require('../controllers/user.controller');
// 📋 List all users (admin only)
router.get('/', protect, permit('admin'), getAllUsers);
// 📋 Get single user by ID (admin only or later, add owner check)
router.get('/:id', protect, permit('admin'), getUserById);
// ✏️ Update user
router.put('/:id', protect, permit('admin'), updateUser);
// ❌ Delete user
router.delete('/:id', protect, permit('admin'), deleteUser);
// Exemple route sécurisée
router.get('/admin', protect, permit('admin'), (req, res) => {
    res.json({ message: 'Bienvenue admin' });
});
router.get('/profile', protect, (req, res) => {
    res.json(req.user);
});
module.exports = router;