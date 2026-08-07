const { Pool } = require('pg');
require('dotenv').config({ path: 'Backend/.env' });
const fs = require('fs');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: { rejectUnauthorized: false }
});

async function check() {
  const { rows } = await pool.query('SELECT boilerplate_code FROM problems WHERE id = 1');
  fs.writeFileSync('db_out_tc.json', JSON.stringify(rows, null, 2));
  process.exit(0);
}
check();
