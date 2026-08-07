const axios = require('axios');
const db = require('./src/config/db');

async function fixAndTest() {
    // 1. Manually correct DB expected outputs for 3 problems to verify
    // Prob 1: Contains Duplicate
    await db.query(`UPDATE test_cases SET expected_output = 'true' WHERE problem_id=1 AND input = '[1,2,3,1]'`);
    await db.query(`UPDATE test_cases SET expected_output = 'false' WHERE problem_id=1 AND input = '[1,2,3,4]'`);
    await db.query(`UPDATE test_cases SET expected_output = 'true' WHERE problem_id=1 AND input = '[1,1,1,3,3,4,3,2,4,2]'`);

    // Prob 2: Valid Anagram
    await db.query(`UPDATE test_cases SET expected_output = 'true' WHERE problem_id=2 AND input = '"anagram", "nagaram"'`);
    await db.query(`UPDATE test_cases SET expected_output = 'false' WHERE problem_id=2 AND input = '"rat", "car"'`);

    // Prob 3: Two Sum
    await db.query(`UPDATE test_cases SET expected_output = '[0,1]' WHERE problem_id=3 AND input = '[2,7,11,15], 9'`);
    await db.query(`UPDATE test_cases SET expected_output = '[1,2]' WHERE problem_id=3 AND input = '[3,2,4], 6'`);
    await db.query(`UPDATE test_cases SET expected_output = '[0,1]' WHERE problem_id=3 AND input = '[3,3], 6'`);

    // 2. Test Contains Duplicate
    console.log('--- Testing Contains Duplicate ---');
    const r1 = await axios.post('http://localhost:8081/api/problems/1/execute', {
        language: 'javascript',
        code: `function containsDuplicate(nums) {
            const set = new Set(nums);
            return set.size !== nums.length;
        }`
    });
    console.log('Problem 1 All Passed:', r1.data.results.every(r => r.passed));
    console.log('Problem 1 Details:', r1.data.results.map(r => ({ expected: r.expectedOutput, actual: r.stdout, passed: r.passed })));

    // 3. Test Valid Anagram
    console.log('\\n--- Testing Valid Anagram ---');
    const r2 = await axios.post('http://localhost:8081/api/problems/2/execute', {
        language: 'javascript',
        code: `function isAnagram(s, t) {
            if(s.length !== t.length) return false;
            let m = new Map();
            for(let c of s) m.set(c, (m.get(c)||0)+1);
            for(let c of t) {
                if(!m.has(c) || m.get(c) === 0) return false;
                m.set(c, m.get(c)-1);
            }
            return true;
        }`
    });
    console.log('Problem 2 All Passed:', r2.data.results.every(r => r.passed));
    console.log('Problem 2 Details:', r2.data.results.map(r => ({ expected: r.expectedOutput, actual: r.stdout, passed: r.passed })));

    // 4. Test Two Sum
    console.log('\\n--- Testing Two Sum ---');
    const r3 = await axios.post('http://localhost:8081/api/problems/3/execute', {
        language: 'javascript',
        code: `function twoSum(nums, target) {
            const map = new Map();
            for(let i=0; i<nums.length; i++){
                if(map.has(target - nums[i])) return [map.get(target-nums[i]), i];
                map.set(nums[i], i);
            }
            return [];
        }`
    });
    console.log('Problem 3 All Passed:', r3.data.results.every(r => r.passed));
    console.log('Problem 3 Details:', r3.data.results.map(r => ({ expected: r.expectedOutput, actual: r.stdout, passed: r.passed })));
    process.exit(0);
}

fixAndTest().catch(console.error);
