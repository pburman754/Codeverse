const { Pool } = require('pg');
require('dotenv').config();

const connectionConfig = {
        user:     process.env.DB_USER     || 'postgres',
        host:     process.env.DB_HOST     || 'localhost',
        database: process.env.DB_NAME     || 'codeverse',
        password: process.env.DB_PASSWORD || 'postgres',
        port:     parseInt(process.env.DB_PORT || '5433', 10),
    };

const pool = new Pool({
    ...connectionConfig,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
    ssl: { rejectUnauthorized: false },
});

pool.on('error', (err) => {
    console.error('Unexpected error on idle DB client', err.message);
});

module.exports = {
    query: (text, params) => pool.query(text, params),
    pool,
};
