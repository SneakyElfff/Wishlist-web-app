const mongoose = require('mongoose');

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = {
        conn: null,
        promise: null
    };
}

async function connectDB() {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!process.env.MONGO_URI) {
        throw new Error('MONGO_URI is not defined');
    }

    if (mongoose.connection.readyState === 0 && cached.conn) {
        cached.conn = null;
        cached.promise = null;
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        })
            .then(() => {
                cached.conn = mongoose.connection;
                console.log('[MongoDB] Connected successfully');
                console.log('[MongoDB] Database name:', mongoose.connection.name);

                return cached.conn;
            })
            .catch(error => {
                cached.conn = null;
                cached.promise = null;

                console.error('[MongoDB] Connection failed:', error.message);

                throw error;
            });
    }

    return cached.promise;
}

module.exports = connectDB;