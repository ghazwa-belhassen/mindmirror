const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const createDefaultAdmin = async () => {
  const existingAdmin = await User.findOne({ role: 'admin' });
  if (!existingAdmin) {
    try {
      //const hashedPassword = await bcrypt.hash('admin123', 10); // ✅ hash the password
      const admin = new User({
        username: 'admin',
        email: 'admin@example.com',
        password: "admin123", // ✅ store hashed password
        role: 'admin'
      });
      await admin.save();
      console.log('✅ Admin par défaut créé avec succès');
    } catch (error) {
      console.error('❌ Erreur lors de la création de l\'admin:', error.message);
    }
  } else {
    console.log('ℹ️ Un admin existe déjà');
  }
};
module.exports = createDefaultAdmin;
