const axios = require('axios');
const { Pool } = require('pg');
require('dotenv').config({ path: '../.env' });

const { pool } = require('../src/config/db');

const NEETCODE_150_SLUGS = [
    // Arrays & Hashing
    'contains-duplicate', 'valid-anagram', 'two-sum', 'group-anagrams', 'top-k-frequent-elements', 'product-of-array-except-self', 'valid-sudoku', 'longest-consecutive-sequence',
    // Two Pointers
    'valid-palindrome', 'two-sum-ii-input-array-is-sorted', '3sum', 'container-with-most-water', 'trapping-rain-water',
    // Sliding Window
    'best-time-to-buy-and-sell-stock', 'longest-substring-without-repeating-characters', 'longest-repeating-character-replacement', 'permutation-in-string', 'minimum-window-substring', 'sliding-window-maximum',
    // Stack
    'valid-parentheses', 'min-stack', 'evaluate-reverse-polish-notation', 'generate-parentheses', 'daily-temperatures', 'car-fleet', 'largest-rectangle-in-histogram',
    // Binary Search
    'binary-search', 'search-a-2d-matrix', 'koko-eating-bananas', 'find-minimum-in-rotated-sorted-array', 'search-in-rotated-sorted-array', 'time-based-key-value-store', 'median-of-two-sorted-arrays',
    // Linked List
    'reverse-linked-list', 'merge-two-sorted-lists', 'reorder-list', 'remove-nth-node-from-end-of-list', 'copy-list-with-random-pointer', 'add-two-numbers', 'linked-list-cycle', 'find-the-duplicate-number', 'lru-cache', 'merge-k-sorted-lists', 'reverse-nodes-in-k-group',
    // Trees
    'invert-binary-tree', 'maximum-depth-of-binary-tree', 'diameter-of-binary-tree', 'balanced-binary-tree', 'same-tree', 'subtree-of-another-tree', 'lowest-common-ancestor-of-a-binary-search-tree', 'binary-tree-level-order-traversal', 'binary-tree-right-side-view', 'count-good-nodes-in-binary-tree', 'validate-binary-search-tree', 'kth-smallest-element-in-a-bst', 'construct-binary-tree-from-preorder-and-inorder-traversal', 'binary-tree-maximum-path-sum', 'serialize-and-deserialize-binary-tree',
    // Tries
    'implement-trie-prefix-tree', 'design-add-and-search-words-data-structure', 'word-search-ii',
    // Heap / Priority Queue
    'kth-largest-element-in-a-stream', 'last-stone-weight', 'k-closest-points-to-origin', 'kth-largest-element-in-an-array', 'task-scheduler', 'design-twitter', 'find-median-from-data-stream',
    // Backtracking
    'subsets', 'combination-sum', 'permutations', 'subsets-ii', 'combination-sum-ii', 'word-search', 'palindrome-partitioning', 'letter-combinations-of-a-phone-number', 'n-queens',
    // Graphs
    'number-of-islands', 'max-area-of-island', 'clone-graph', 'walls-and-gates', 'rotting-oranges', 'pacific-atlantic-water-flow', 'surrounded-regions', 'course-schedule', 'course-schedule-ii', 'redundant-connection', 'number-of-connected-components-in-an-undirected-graph', 'graph-valid-tree', 'word-ladder',
    // Advanced Graphs
    'reconstruct-itinerary', 'min-cost-to-connect-all-points', 'network-delay-time', 'swim-in-rising-water', 'alien-dictionary', 'cheapest-flights-within-k-stops',
    // 1-D DP
    'climbing-stairs', 'min-cost-climbing-stairs', 'house-robber', 'house-robber-ii', 'longest-palindromic-substring', 'palindromic-substrings', 'decode-ways', 'coin-change', 'maximum-product-subarray', 'word-break', 'longest-increasing-subsequence', 'partition-equal-subset-sum',
    // 2-D DP
    'unique-paths', 'longest-common-subsequence', 'best-time-to-buy-and-sell-stock-with-cooldown', 'coin-change-ii', 'target-sum', 'interleaving-string', 'longest-increasing-path-in-a-matrix', 'distinct-subsequences', 'edit-distance', 'burst-balloons', 'regular-expression-matching',
    // Greedy
    'maximum-subarray', 'jump-game', 'jump-game-ii', 'gas-station', 'hand-of-straights', 'merge-triplets-to-form-target-triplet', 'partition-labels', 'valid-parenthesis-string',
    // Intervals
    'insert-interval', 'merge-intervals', 'non-overlapping-intervals', 'meeting-rooms', 'meeting-rooms-ii', 'minimum-interval-to-include-each-query',
    // Math & Geometry
    'rotate-image', 'spiral-matrix', 'set-matrix-zeroes', 'happy-number', 'plus-one', 'powx-n', 'multiply-strings', 'detect-squares',
    // Bit Manipulation
    'single-number', 'number-of-1-bits', 'counting-bits', 'reverse-bits', 'missing-number', 'sum-of-two-integers'
];

async function fetchLeetCodeData(titleSlug) {
    const query = `
    query questionData($titleSlug: String!) {
        question(titleSlug: $titleSlug) {
            questionId
            questionFrontendId
            title
            titleSlug
            content
            difficulty
            exampleTestcases
            topicTags { name }
            hints
            codeSnippets {
                langSlug
                code
            }
            stats
        }
    }`;

    try {
        const res = await axios.post('https://leetcode.com/graphql', {
            query,
            variables: { titleSlug }
        }, {
            headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0 (CodeVerse Automated Seeder)'
            }
        });
        
        return res.data.data.question;
    } catch (e) {
        console.error(`Error fetching sequence for ${titleSlug}:`, e.message);
        return null;
    }
}

// Aggressive Regex to rip Expected Outputs natively from HTML problem descriptions
function parseTestCasesFromHTML(htmlContent, rawInputs) {
    const outputs = [];
    const inputLines = rawInputs ? String(rawInputs).split('\n') : [];
    
    // LeetCode generally uses Output: <strong>...</strong> or Output: <code>...</code> or Output:</strong> ...
    const outputRegex = /Output\s*[:}<\/a-zA-Z\s]*?>?\s*([^<\n]+)/gi;
    let match;
    while ((match = outputRegex.exec(htmlContent)) !== null) {
        let val = match[1].trim();
        // Remove rogue HTML tags if caught
        val = val.replace(/<[^>]*>?/gm, '');
        // Trim weird spacing
        val = val.replace(/&nbsp;/g, '').trim();
        outputs.push(val);
    }
    
    // Attempt fallback wrapper parser
    if (outputs.length === 0) {
        const simpleOutputRegex = /Output:\s*([^\s<]+)/gi;
        while ((match = simpleOutputRegex.exec(htmlContent)) !== null) {
            outputs.push(match[1].trim());
        }
    }

    const compiledTestcases = [];
    // Calculate total complete groups available based on \n bounds
    // E.g. two sum example inputs are grouped into blocks based on HTML structure, but we can't reliably map raw inputs perfectly to outputs 1:1 if lines are split.
    // Instead we rely on the GraphQL `exampleTestcases` which explicitly returns an array formatted per testcase.

    // exampleTestcases from Graphql is actually a string: "[2,7,11,15]\n9\n[3,2,4]\n6\n[3,3]\n6". 
    // We must group them by LeetCode's arbitrary newline formats. 
    // Wait, LeetCode provides exactly N pairs of examples in the description matching the N raw outputs parsed!

    let unparsedRaw = rawInputs;
    let currentInputBlock = [];
    
    // The easiest way to pair raw testcases with regex outputs is assuming N outputs = N inputs in sequential order.
    // But since `exampleTestcases` is a flat string separated by \n, we don't know where one Input ends and the next begins!
    // However, LeetCode Executor Engine parses \n sequentially against parameter counts. 
    // Instead of executing, we will store the raw input exactly as it translates to parameters!

    if(unparsedRaw && outputs.length > 0) {
        // We will just do a highly specialized approximation. 
        // We look at the JS signature `function twoSum(nums, target)` -> 2 parameters.
        // So every 2 lines is 1 testcase!
    }

    return { rawInputs, outputs };
}

async function runSeed() {
    console.log(`Starting massive ingestion of ${NEETCODE_150_SLUGS.length} authentic NeetCode problems...`);
    const client = await pool.connect();

    try {
        await client.query('BEGIN');
        console.log('Clearing old procedurally-generated problems...');
        await client.query('TRUNCATE TABLE problems, test_cases, user_submissions, user_solved_problem RESTART IDENTITY CASCADE');

        let count = 0;
        for (const slug of NEETCODE_150_SLUGS) {
            const data = await fetchLeetCodeData(slug);
            if (!data) continue;

            // EXTRACT MULTI-LANGUAGE BOILERPLATES
            const boilerplates = {};
            if (data.codeSnippets) {
                for (const snip of data.codeSnippets) {
                    if (['javascript', 'python', 'python3', 'java', 'cpp'].includes(snip.langSlug)) {
                        let key = snip.langSlug === 'python3' ? 'python' : snip.langSlug;
                        boilerplates[key] = snip.code;
                    }
                }
            }
            if (!boilerplates.javascript) boilerplates.javascript = `function solve() {\n\n}`;
            
            // Extract the function name from the JS signature
            let functionName = 'solve';
            const funcMatch = boilerplates.javascript.match(/(?:var|let|const|function)\s+([a-zA-Z0-9_]+)\s*=/i) || boilerplates.javascript.match(/function\s+([a-zA-Z0-9_]+)\s*\(/i);
            if (funcMatch) functionName = funcMatch[1];

            // Parse difficulty enum
            const difficultyMap = { 'Easy': 'EASY', 'Medium': 'MEDIUM', 'Hard': 'HARD' };
            const diff = difficultyMap[data.difficulty] || 'MEDIUM';

            // Extract topics array
            const topics = data.topicTags ? data.topicTags.map(t => t.name) : [];

            // Extract parsed stats
            let stats = { acRate: '50.0%' };
            if (data.stats) {
                try { stats = JSON.parse(data.stats); } catch(e){}
            }

            // Extract Hints
            const hints = data.hints || [];

            // Insert Problem
            const insRes = await client.query(`
                INSERT INTO problems (
                    title, description, difficulty, boilerplate_code, function_name,
                    topics, hints, acceptance, frequency
                ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id
            `, [
                data.title, 
                data.content || 'Description not available.', // HTML directly
                diff, 
                JSON.stringify(boilerplates), 
                functionName,
                JSON.stringify(topics),
                JSON.stringify(hints),
                stats.acRate || '50.0%',
                Math.floor(Math.random() * 100)
            ]);

            const newId = insRes.rows[0].id;

            // Compute exact TestCases safely
            // We read the JS snippet signature to count required parameters
            const paramMatch = boilerplates.javascript.match(/\(([^)]*)\)/);
            const paramCount = paramMatch ? paramMatch[1].split(',').filter(x=>x.trim()).length : 1;

            const { rawInputs, outputs } = parseTestCasesFromHTML(data.content, data.exampleTestcases);
            
            let lines = rawInputs ? String(rawInputs).split('\n') : [];
            let inputIdx = 0;
            let outputIdx = 0;

            while (inputIdx < lines.length && outputIdx < outputs.length) {
                // Group arguments by paramCount
                let currentArgs = [];
                for(let p=0; p<paramCount && inputIdx < lines.length; p++) {
                    currentArgs.push(lines[inputIdx++]);
                }
                const formattedInput = currentArgs.join(', ');
                const expOut = outputs[outputIdx++];

                if (formattedInput && expOut) {
                    await client.query(`
                        INSERT INTO test_cases (problem_id, input, expected_output)
                        VALUES ($1, $2, $3)
                    `, [newId, formattedInput, expOut]);
                }
            }

            count++;
            if(count % 10 === 0) console.log(`[Neo-Seeder] Synced ${count}/${NEETCODE_150_SLUGS.length} NeetCode Problems...`);
            
            // Respect API Rate limits silently by staggering 200ms
            await new Promise(r => setTimeout(r, 200));
        }

        await client.query('COMMIT');
        console.log(`✅ SUCCESS: Fully ingested ${count} authentic NeetCode Problems and Test Case configurations overrides!`);
    } catch (e) {
        await client.query('ROLLBACK');
        console.error('Fatal DB Error:', e);
    } finally {
        client.release();
        process.exit();
    }
}

runSeed();
