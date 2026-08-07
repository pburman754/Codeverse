require('dotenv').config();
const { Pool } = require('pg');
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: { rejectUnauthorized: false }
});

pool.query("SELECT COUNT(*) FROM problems WHERE boilerplate_code IS NOT NULL AND boilerplate_code != '{}'")
  .then(r => console.log('Boilerplates count:', r.rows[0].count))
  .catch(e => console.error(e.message))
  .finally(() => pool.end());
