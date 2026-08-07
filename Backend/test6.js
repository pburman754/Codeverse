const db = require('./src/config/db');
db.query("SELECT input FROM test_cases WHERE problem_id = 3")
.then(r => { 
  const parsed = r.rows.map(tc => { 
    try { return JSON.parse(`[${tc.input}]`); } 
    catch(e) { return tc.input; } 
  }); 
  console.log('first parsed element:', parsed[0]);
  console.log('typeof first parsed element:', typeof parsed[0]);
  console.log('isArray?', Array.isArray(parsed[0]));
})
.catch(console.error).finally(()=>process.exit(0));
