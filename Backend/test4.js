const db = require('./src/config/db');
db.query('SELECT input FROM test_cases WHERE problem_id = 3').then(r => console.log(r.rows)).catch(console.error).finally(()=>process.exit(0));
