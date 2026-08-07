const axios = require('axios');
async function run() {
  const r = await axios.post('http://localhost:8081/api/problems/1/execute', {
    code: 'function twoSum(a, b) { console.log(typeof a, a, typeof b, b); return [a, b]; }',
    language: 'javascript'
  });
  console.dir(r.data, {depth: null});
}
run();
