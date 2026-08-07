const fs = require('fs');
async function test() {
  const code = `
function containsDuplicate(nums) {
    return new Set(nums).size !== nums.length;
}
  `;
  const res = await fetch('http://localhost:8081/api/problems/1/execute', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, language: 'javascript' })
  });
  const data = await res.json();
  fs.writeFileSync('output.json', JSON.stringify(data, null, 2));
}
test();
