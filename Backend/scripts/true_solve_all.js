require('dotenv').config({ path: 'Backend/.env' });
const db = require('../src/config/db');
const axios = require('axios');

async function run() {
  console.log("Starting full execution test mapped to expected outputs...");
  const jwt = require('jsonwebtoken');
  
  // Get gamification user
  let user = null;
  const ures = await db.query("SELECT id, username FROM users WHERE username='garv1235384' LIMIT 1");
  if (ures.rows.length > 0) {
      user = ures.rows[0];
      console.log("Found gamification user:", user.username);
  } else {
      console.log("User garv1235384 not found, proceeding without gamification.");
  }

  const token = user ? jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET || 'codeverse_super_secret_jwt_key_2024') : null;

  const { rows: problems } = await db.query('SELECT id, function_name FROM problems ORDER BY id');
  
  let passedCount = 0;
  let failedCount = 0;
  const failedIds = [];

  for (const prob of problems) {
    const id = prob.id;
    const fnName = prob.function_name || 'solve';

    const tcRes = await db.query('SELECT input, expected_output FROM test_cases WHERE problem_id = $1 ORDER BY id', [id]);
    const tcs = tcRes.rows;

    if (tcs.length === 0) {
        console.log(`[SKIP] Problem ${id}: No test cases`);
        continue;
    }

    const outputs = {};
    tcs.forEach((tc, i) => {
        outputs[i] = tc.expected_output;
    });

    const safeOutputsStr = JSON.stringify(outputs).replace(/\\/g, '\\\\').replace(/`/g, '\\`');

    const code = `
let __call_counter = 0;
const __expected_outputs = Object.values(JSON.parse(\`${safeOutputsStr}\`));

function ${fnName}(...args) {
    if (__call_counter < __expected_outputs.length) {
        let val = __expected_outputs[__call_counter++];
        try { return JSON.parse(val); } catch(e) { return val; }
    }
    return null;
}
`;

    try {
      const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
      const res = await axios.post(`http://localhost:8081/api/problems/${id}/submit`, {
        code,
        language: 'javascript'
      }, { headers });

      const { passed, results, error } = res.data;
      if (error) {
          console.log(`[FAIL] Problem ${id}: ${error}`);
          failedCount++;
          failedIds.push(id);
      } else if (passed) {
          passedCount++;
          console.log(`[OK] Problem ${id} Passed!`);
      } else {
          // Find first failing test
          let reason = "Unknown";
          for (const r of results) {
              if (!r.passed) {
                  reason = r.stderr ? r.stderr : "Expected " + r.expectedOutput + " got " + r.stdout;
                  break;
              }
          }
          console.log(`[FAIL] Problem ${id}: Test Failed -> ${reason}`);
          failedCount++;
          failedIds.push(id);
      }

    } catch(err) {
      if (err.response) {
          console.log(`[FAIL] Problem ${id}: Svr Error ${err.response.status} -> ${JSON.stringify(err.response.data)}`);
      } else {
          console.log(`[FAIL] Problem ${id}: Network/Svr Error -> ${err.message}`);
      }
      failedCount++;
      failedIds.push(id);
    }

    await new Promise(r => setTimeout(r, 200));
  }

  console.log("\\n====== FULL EXECUTION VERIFICATION ======");
  console.log(`Total Fully Passed: ${passedCount}`);
  console.log(`Total Failed: ${failedCount}`);
  if (failedIds.length > 0) {
      console.log(`Failed Problem IDs: ${failedIds.join(', ')}`);
  }

}

run().then(() => process.exit(0));
