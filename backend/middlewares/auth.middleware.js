const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

const protect = async (req, res, next) => {
  if (process.env.NODE_ENV === 'development' && process.env.DISABLE_AUTH === 'true') {
    req.user = {
      id: '000000000000000000000000',
      username: 'dev-bypass',
      email: 'dev-bypass@example.com',
      role: 'admin'
    };
    console.warn('⚠️ Auth disabled for dev mode');
    return next();
  }

  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token manquant' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    if (!user) return res.status(401).json({ message: 'Utilisateur non trouvé' });

    req.user = { id: user._id };
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalide' });
  }
};

module.exports = protect;


