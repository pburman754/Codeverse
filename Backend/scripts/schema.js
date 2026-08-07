const { Pool } = require('pg');
require('dotenv').config({ path: '../.env' });
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 5432,
    ssl: { rejectUnauthorized: false }
});

pool.query("SELECT conname, pg_get_constraintdef(oid) FROM pg_constraint WHERE conrelid = 'problems'::regclass").then(res => {
    console.log(res.rows);
    process.exit();
}).catch(console.error);
