const User = require('../models/user.model');
const generateToken = require('../utils/generateToken');
// 🟢 Get all users (admin only)
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
// 🟢 Get one user by ID (admin or owner)
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
// 🟡 Update user (admin or owner)
exports.updateUser = async (req, res) => {
    try {
        const updates = req.body;
        const user = await User.findByIdAndUpdate(req.params.id, updates, {
            new: true,
            runValidators: true,
        }).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
// 🔴 Delete user (admin only)
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json({ message: 'User deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
// Register new user
exports.register = async (req, res) => {
    const { username, email, password, role } = req.body;
    try {
        // Check if user already exists (optional but recommended)
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });
        const user = new User({ username, email, password, role });
        await user.save();
        res.status(201).json({
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            },
            token: generateToken(user)
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
// Login existing user
exports.login = async (req, res) => {
    const { email, password } = req.body;
    console.log(email ,password)
    try {
        const user = await User.findOne({ email });
        const isMatch = await user.matchPassword(password);
console.log('Résultat matchPassword:', isMatch,user);  // true or false

        if (!user || !(await User.findOne({password}))) {
            return res.status(401).json({ message: 'Mail ou password incorecct' });
        }
        res.json({
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            },
            token: generateToken(user)
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
