const db = require('./src/config/db');

async function test() {
  try {
    const res = await db.query("SELECT column_name, data_type, character_maximum_length FROM information_schema.columns WHERE table_name = 'users'");
    require('fs').writeFileSync('schema.json', JSON.stringify(res.rows, null, 2));
  } catch(e) {
    console.error(e);
  }
  process.exit(0);
}
test();
