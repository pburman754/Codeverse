const { Pool } = require('pg');
const fs = require('fs');
require('dotenv').config({ path: 'Backend/.env' });

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: { rejectUnauthorized: false }
});

pool.query(`SELECT id, title FROM problems WHERE id IN (21, 32, 60, 61, 68, 69, 82, 89, 90, 96) ORDER BY id`)
  .then(res => fs.writeFileSync('no_tc_probs.json', JSON.stringify(res.rows, null, 2), 'utf8'))
  .catch(console.error)
  .finally(() => pool.end());
