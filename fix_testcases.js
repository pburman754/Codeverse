const { Pool } = require('pg');
const axios = require('axios');
require('dotenv').config({ path: 'Backend/.env' });

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: { rejectUnauthorized: false }
});

const HEADERS = {
    'Content-Type': 'application/json',
    'Referer': 'https://leetcode.com',
    'User-Agent': 'Mozilla/5.0'
};

async function fixAllProblems() {
    const { rows: problems } = await pool.query('SELECT id, title FROM problems ORDER BY id');
    
    for (const prob of problems) {
        const id = prob.id;
        const titleSlug = prob.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        console.log(`Processing problem ${id}: ${titleSlug}`);
        
        try {
            const res = await axios.post('https://leetcode.com/graphql', {
                query: `query q($titleSlug: String!) { question(titleSlug: $titleSlug) { exampleTestcases } }`,
                variables: { titleSlug }
            }, { headers: HEADERS });
            
            if (!res.data.data.question || !res.data.data.question.exampleTestcases) {
                console.log(`Skipping ${id}: no exampleTestcases`);
                continue;
            }
            
            const rawInputs = res.data.data.question.exampleTestcases.split('\n');
            const { rows: tcs } = await pool.query('SELECT id, input, expected_output FROM test_cases WHERE problem_id = $1 ORDER BY id', [id]);
            const numOutputs = tcs.length;
            
            if (numOutputs === 0 || rawInputs.length % numOutputs !== 0) {
                console.log(`Skipping ${id}: input/output count mismatch. Inputs: ${rawInputs.length}, Outputs: ${numOutputs}`);
                continue;
            }
            
            const paramCount = rawInputs.length / numOutputs;
            if (paramCount > 1) {
                console.log(`Fixing ${id}: Param count = ${paramCount}`);
                for (let i = 0; i < numOutputs; i++) {
                    const chunk = rawInputs.slice(i * paramCount, (i + 1) * paramCount);
                    const newInput = chunk.join(',');
                    await pool.query('UPDATE test_cases SET input = $1 WHERE id = $2', [newInput, tcs[i].id]);
                }
            }
        } catch(e) {
            console.error(`Failed ${id}:`, e.message);
        }
        
        // Rate limit protection
        await new Promise(r => setTimeout(r, 200));
    }
    console.log("All problems processed!");
}

fixAllProblems().then(() => process.exit(0));
