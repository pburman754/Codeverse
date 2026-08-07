const db = require('./src/config/db');
db.query("SELECT description FROM problems WHERE title ILIKE '%Valid Palindrome%'")
  .then(r => console.log(r.rows[0].description))
  .catch(console.error).finally(()=>process.exit(0));
