/**
 * fix_expected_outputs.js
 * 
 * Patches all test_cases in the DB with correct expected_output values
 * by re-fetching from the LeetCode GraphQL API.
 * Also fixes the input format to use correct comma-separated per-testcase format.
 */
const axios = require('axios');
const { pool } = require('../src/config/db');

const HEADERS = {
    'Content-Type': 'application/json',
    'Referer': 'https://leetcode.com',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    'x-csrftoken': 'abc123',
};

async function fetchProblemData(titleSlug) {
    try {
        const res = await axios.post('https://leetcode.com/graphql', {
            query: `query q($titleSlug: String!) {
                question(titleSlug: $titleSlug) {
                    exampleTestcases
                    content
                    codeSnippets { langSlug code }
                }
            }`,
            variables: { titleSlug }
        }, { headers: HEADERS, timeout: 15000 });
        return res.data?.data?.question;
    } catch (e) {
        console.error(`  Failed fetching ${titleSlug}: ${e.message}`);
        return null;
    }
}

/**
 * Extracts expected outputs from LeetCode HTML description.
 * LeetCode format is either:
 *   <strong>Output:</strong> [0,1]
 *   <strong class="example-io">Output: </strong>[0,1]
 *   Output: <strong>true</strong>
 */
function extractOutputsFromHTML(html) {
    if (!html) return [];
    const outputs = [];
    
    // Match all variations of Output in LeetCode HTML
    const patterns = [
        // <strong>Output:</strong> value
        /<strong[^>]*>Output:<\/strong>\s*([^<\n]+)/gi,
        // <strong class="example-io">Output: </strong>value
        /<strong[^>]*>Output:\s*<\/strong>\s*([^<\n]+)/gi,
        // Output: <strong>value</strong>  
        /Output:\s*<strong[^>]*>([^<]+)<\/strong>/gi,
        // Output: <code>value</code>
        /Output:\s*<code[^>]*>([^<]+)<\/code>/gi,
        // Plain: Output: value (on its own line)
        /\bOutput:\s*([^\n<]+)/gi,
    ];

    let found = false;
    for (const pattern of patterns) {
        let match;
        const tempOutputs = [];
        while ((match = pattern.exec(html)) !== null) {
            let val = match[1].trim()
                .replace(/&quot;/g, '"')
                .replace(/&#39;/g, "'")
                .replace(/&amp;/g, '&')
                .replace(/&lt;/g, '<')
                .replace(/&gt;/g, '>')
                .replace(/<[^>]*>/g, '')  // strip any remaining html tags
                .trim();
            if (val && val !== ':') {
                tempOutputs.push(val);
            }
        }
        if (tempOutputs.length > 0) {
            // Use the regex that got the most results
            for (const o of tempOutputs) outputs.push(o);
            found = true;
            break;
        }
    }
    
    // Deduplicate while preserving order
    return [...new Set(outputs)];
}

/**
 * Parse exampleTestcases string into individual test cases grouped by paramCount.
 * exampleTestcases from LeetCode is a flat newline-separated string like:
 *   "[2,7,11,15]\n9\n[3,2,4]\n6\n[3,3]\n6"
 * Each group of paramCount lines = 1 test case.
 */
function parseTestCaseInputs(exampleTestcases, paramCount) {
    if (!exampleTestcases) return [];
    const lines = exampleTestcases.split('\n').filter(l => l.trim() !== '');
    const cases = [];
    for (let i = 0; i < lines.length; i += paramCount) {
        const group = lines.slice(i, i + paramCount);
        if (group.length === paramCount) {
            cases.push(group.join(', '));
        }
    }
    return cases;
}

async function run() {
    const client = await pool.connect();
    try {
        // Get all problems with their slug (derived from title) and function_name
        const { rows: problems } = await client.query(
            `SELECT id, title, function_name, boilerplate_code FROM problems ORDER BY id`
        );
        
        console.log(`Found ${problems.length} problems. Starting fix...`);
        let fixed = 0;
        let failed = 0;

        for (const prob of problems) {
            // Convert title to slug
            const slug = prob.title.toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .trim();

            const data = await fetchProblemData(slug);
            if (!data) {
                console.log(`  [SKIP] ${prob.title} — failed to fetch`);
                failed++;
                await new Promise(r => setTimeout(r, 300));
                continue;
            }

            // Count parameters from JS boilerplate
            let paramCount = 1;
            try {
                const bp = JSON.parse(prob.boilerplate_code);
                const jsCode = bp.javascript || bp.js || '';
                const paramMatch = jsCode.match(/\(([^)]*)\)/);
                if (paramMatch && paramMatch[1].trim()) {
                    paramCount = paramMatch[1].split(',').filter(x => x.trim()).length;
                }
            } catch (_) {}

            // Get correct inputs from exampleTestcases
            const inputs = parseTestCaseInputs(data.exampleTestcases, paramCount);
            
            // Get correct outputs from HTML description  
            const outputs = extractOutputsFromHTML(data.content);

            if (inputs.length === 0 || outputs.length === 0) {
                console.log(`  [SKIP] ${prob.title} — no testcases found (inputs:${inputs.length}, outputs:${outputs.length})`);
                failed++;
                await new Promise(r => setTimeout(r, 200));
                continue;
            }

            // Delete old test cases and re-insert with correct data
            await client.query('DELETE FROM test_cases WHERE problem_id = $1', [prob.id]);

            let inserted = 0;
            const count = Math.min(inputs.length, outputs.length);
            for (let i = 0; i < count; i++) {
                const input = inputs[i];
                const expectedOutput = outputs[i];
                if (input && expectedOutput) {
                    await client.query(
                        'INSERT INTO test_cases (problem_id, input, expected_output) VALUES ($1, $2, $3)',
                        [prob.id, input, expectedOutput]
                    );
                    inserted++;
                }
            }

            console.log(`  [OK] ${prob.title} — ${inserted} test cases (params:${paramCount})`);
            fixed++;

            // Rate limit
            await new Promise(r => setTimeout(r, 250));
        }

        console.log(`\n✅ Done! Fixed: ${fixed}, Failed/Skipped: ${failed}`);
    } finally {
        client.release();
        process.exit(0);
    }
}

run().catch(e => { console.error(e); process.exit(1); });
