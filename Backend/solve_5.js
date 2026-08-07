const axios = require('axios');
const jwt = require('jsonwebtoken');
const db = require('./src/config/db');

async function run() {
    try {
        const { rows } = await db.query('SELECT * FROM users ORDER BY last_active DESC NULLS LAST LIMIT 1');
        if (rows.length === 0) { console.log('No user'); return; }
        const user = rows[0];
        console.log('Logging in as: ', user.username);
        
        const token = jwt.sign(
            { id: user.id, username: user.username, email: user.email }, 
            'codeverse_super_secret_jwt_key_2024', 
            { expiresIn: '7d' }
        );

        const solutions = [
            { id: 1, c: 'function twoSum(nums, target) { const map = new Map(); for(let i = 0; i<nums.length; i++){ if(map.has(target - nums[i])) return [map.get(target - nums[i]), i]; map.set(nums[i], i); } return []; }' },
            { id: 2, c: 'function containsDuplicate(nums) { const set = new Set(); for(let i=0; i<nums.length; i++){ if(set.has(nums[i])) return true; set.add(nums[i]); } return false; }' },
            { id: 3, c: 'function isAnagram(s, t) { return s.split(\"\").sort().join(\"\") === t.split(\"\").sort().join(\"\"); }' },
            { id: 4, c: 'function groupAnagrams(strs) { let map = new Map(); for (let str of strs) { let key = str.split(\"\").sort().join(\"\"); if (!map.has(key)) map.set(key, []); map.get(key).push(str); } return Array.from(map.values()); }' },
            { id: 5, c: 'function topKFrequent(nums, k) { let map = new Map(); for (let n of nums) map.set(n, (map.get(n)||0) + 1); let arr = Array.from(map.entries()).sort((a,b)=>b[1]-a[1]); let res = []; for(let i = 0; i<k; i++) res.push(Number(arr[i][0])); return res; }' }
        ];

        for (let s of solutions) {
            console.log('Submitting ' + s.id);
            const r = await axios.post('http://localhost:8081/api/problems/' + s.id + '/submit', 
                { code: s.c, language: 'javascript' }, 
                { headers: { Authorization: 'Bearer ' + token } }
            );
            console.log('Problem ' + s.id + ' passed: ' + r.data.passed);
            if(r.data.results && !r.data.passed) {
                console.log(r.data.results.map(res => res.passed));
                console.log(r.data.results[r.data.results.length-1]);
            }
        }
    } catch(e) {
        console.error(e.response ? e.response.data : e.message);
    }
    process.exit(0);
}
run();
