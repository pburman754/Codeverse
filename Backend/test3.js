const axios = require('axios');
async function run() {
  const r = await axios.post('http://localhost:8081/api/problems/3/execute', {
    code: 'function twoSum(a, b) { console.log("PARAM A:", typeof a, a, "PARAM B:", typeof b, b); return [0, 1]; }',
    language: 'javascript'
  });
  console.dir(r.data, {depth: null});
}
run();
