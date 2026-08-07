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

async function run() {
  try {
    const res = await pool.query("SELECT COUNT(*) as cnt FROM problems WHERE solution IS NOT NULL AND solution != ''");
    console.log(`Problems with solutions: ${res.rows[0].cnt}`);
  } catch(e) {
    console.log("Error:", e.message);
  } finally {
    pool.end();
  }
}
run();
