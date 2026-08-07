const axios = require('axios');
async function run() {
  const r = await axios.post('http://localhost:8081/api/problems/3/execute', {
    code: 'function twoSum(nums, target) { console.log(JSON.stringify({t_nums: typeof nums, nums: nums, isArray: Array.isArray(nums)})); return [0,1]; }',
    language: 'javascript'
  });
  require('fs').writeFileSync('result.json', JSON.stringify(r.data, null, 2));
}
run();
