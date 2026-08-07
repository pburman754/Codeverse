const { Pool } = require('pg');
const axios = require('axios');
require('dotenv').config({ path: 'Backend/.env' });

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: { rejectUnauthorized: false }
});

async function verifyAll() {
  console.log("Starting verification of all 148+ problems using JS boilerplate...");
  const { rows: problems } = await pool.query('SELECT id, boilerplate_code FROM problems ORDER BY id');
  
  let passedCount = 0;
  let failedCount = 0;
  const failedIds = [];

  for (const prob of problems) {
    const id = prob.id;
    if (!prob.boilerplate_code) {
        console.log(`[SKIP] Problem ${id} has no boilerplate`);
        continue;
    }

    let code;
    try {
        const bp = typeof prob.boilerplate_code === 'string' ? JSON.parse(prob.boilerplate_code) : prob.boilerplate_code;
        code = bp.javascript || bp.js;
    } catch(e) {
        code = prob.boilerplate_code.javascript || "";
    }

    if (!code) {
        console.log(`[SKIP] Problem ${id} has no JS boilerplate`);
        continue;
    }

    try {
      const res = await axios.post(`http://localhost:8081/api/problems/${id}/submit`, {
        code,
        language: 'javascript'
      });

      const results = res.data.results || [];
      if (results.length === 0) {
          console.log(`[FAIL] Problem ${id}: No testcase results returned`);
          failedCount++;
          failedIds.push(id);
          continue;
      }

      // Check for errors in the test cases
      let hasError = false;
      let errMsg = "";
      for (const r of results) {
          if (r.stderr && r.stderr.trim() !== '') {
              hasError = true;
              errMsg = r.stderr.trim().substring(0, 50);
              break;
          }
      }

      if (hasError) {
          console.log(`[FAIL] Problem ${id}: Execution error -> ${errMsg}...`);
          failedCount++;
          failedIds.push(id);
      } else {
          // console.log(`[OK] Problem ${id}`);
          passedCount++;
      }

    } catch(err) {
      console.log(`[FAIL] Problem ${id}: Network/Server error -> ${err.message}`);
      failedCount++;
      failedIds.push(id);
    }
    
    // Sleep to prevent 429 Too Many Requests
    await new Promise(r => setTimeout(r, 1000));
  }

  console.log("\n====== VERIFICATION COMPLETE ======");
  console.log(`Total Passed (No Execution Errors): ${passedCount}`);
  console.log(`Total Failed (Execution/Syntax): ${failedCount}`);
  if (failedIds.length > 0) {
      console.log(`Failed Problem IDs: ${failedIds.join(', ')}`);
  }
}

verifyAll().then(() => process.exit(0));
