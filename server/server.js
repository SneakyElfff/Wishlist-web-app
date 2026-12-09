const express = require('express');
const requireDB = require('./middleware/requireDB');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));

app.use(express.json());

// Base API route (health check)
app.get('/api', (req, res) => {
    res.send('WishList API is running');
});

app.use('/api', requireDB);

// Routes (API должны быть до статических файлов и SPA)
console.log('Loading gift routes...'); // Для отладки
const giftRoutes = require('./routes/gifts');
app.use('/api/gifts', giftRoutes);

const authRoutes = require('./routes/auth');
app.use('/api', authRoutes);

const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);

// Обслуживание статических файлов React
const buildPath = path.join(__dirname, '../client/build');

app.use(express.static(buildPath));

// Обработка всех остальных GET-запросов для SPA
app.get('*', (req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'));
});

// Export Express app for Vercel
module.exports = app;