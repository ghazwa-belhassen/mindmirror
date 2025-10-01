const app = require('./app');
const PORT = process.env.PORT || 5000;
const createDefaultAdmin = require('./config/adminSeeder');
app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);
    await createDefaultAdmin();
});