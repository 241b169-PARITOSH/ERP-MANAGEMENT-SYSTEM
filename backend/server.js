const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose'); // Added the database connector tool

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
    res.send('ERP Backend Server is Running successfully!');
});
// Link our new authentication system routes
app.use('/api/auth', require('./routes/auth'));
// CONNECT TO THE DATABASE (New Code!)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Database Connected Successfully! 🎉'))
    .catch((err) => console.error('Database Connection Error ❌:', err));

// Start Server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is happily running on port ${PORT}`);
});