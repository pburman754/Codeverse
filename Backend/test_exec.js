const axios = require('axios');
const db = require('./src/config/db');

async function testExec() {
    try {
        const titleFetch = await db.query("SELECT id, title, function_name FROM problems WHERE title ILIKE '%Two Sum%' LIMIT 1");
        if (titleFetch.rows.length === 0) { console.log('Problem not found'); return; }
        const prob = titleFetch.rows[0];
        console.log('Testing:', prob.title, prob.id);
        
        // Exact solution
        let code = `function ${prob.function_name}(nums, target) {
            const map = new Map();
            for(let i=0; i<nums.length; i++){
                if(map.has(target - nums[i])) return [map.get(target-nums[i]), i];
                map.set(nums[i], i);
            }
            return [];
        }`;

        const r = await axios.post('http://localhost:8081/api/problems/' + prob.id + '/execute', {
            code, language: 'javascript'
        });
        
        console.log('Results passed:', r.data.results.map(x => x.passed));
        if(!r.data.results.every(x=>x.passed)) console.log('Full r:', r.data.results);
    } catch(e) {
        console.error(e.response ? e.response.data : e.message);
    }
    process.exit(0);
}
testExec();
