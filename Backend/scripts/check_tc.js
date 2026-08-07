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
    const r = await pool.query("SELECT problem_id, COUNT(*) as c FROM test_cases GROUP BY problem_id ORDER BY problem_id");
    console.log("Total mapped testcase rows:", r.rows.length);
    console.log("Probs with 0 testcases:", 148 - r.rows.length);
  } catch(e) {
    console.log("Error:", e.message);
  } finally {
    pool.end();
  }
}
run();
