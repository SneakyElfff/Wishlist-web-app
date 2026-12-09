const connectDB = require('../config/db');

async function requireDB(req, res, next) {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error('[DB Middleware] Database unavailable:', error.message);

        res.status(503).json({
            message: 'База данных временно недоступна'
        });
    }
}

module.exports = requireDB;
