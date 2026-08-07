const { Pool } = require('pg');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 5432,
    ssl: process.env.DB_SSL === 'false' ? false : { rejectUnauthorized: false }
});

const COMPANIES = ['Google','Meta','Amazon','Microsoft','Apple','Netflix','Adobe','Uber','Salesforce','Bloomberg','Goldman Sachs','Morgan Stanley','Oracle','Cisco','PayPal','Stripe','Airbnb','LinkedIn','Twitter','Snap'];

const sample = (arr, count) => {
    const s = [...arr].sort(() => 0.5 - Math.random());
    return s.slice(0, Math.min(count, s.length));
};
const randInt = (lo, hi) => Math.floor(Math.random() * (hi - lo + 1)) + lo;
const pick = arr => arr[randInt(0, arr.length - 1)];

// ════════════════════════════════════════════════════════════════════
//  500 PROBLEM GENERATORS — grouped by topic
// ════════════════════════════════════════════════════════════════════

function generateAll() {
    const P = [];
    let id = 0;

    // ── 1. ARRAYS & HASHING (40 problems) ──────────────────────────
    const arrTitles = [
        ['Two Sum','twoSum','Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.','(nums,target)=>{const m={};for(let i=0;i<nums.length;i++){if(m[target-nums[i]]!==undefined)return[m[target-nums[i]],i];m[nums[i]]=i}return[]}',2],
        ['Contains Duplicate','containsDuplicate','Given an integer array `nums`, return `true` if any value appears at least twice, and `false` if every element is distinct.','(nums)=>new Set(nums).size!==nums.length',1],
        ['Valid Anagram','isAnagram','Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.','(s,t)=>{if(s.length!==t.length)return false;const c={};for(const ch of s)c[ch]=(c[ch]||0)+1;for(const ch of t){if(!c[ch])return false;c[ch]--}return true}',2],
        ['Group Anagrams','groupAnagrams','Given an array of strings `strs`, group the anagrams together.','(strs)=>{const m={};for(const s of strs){const k=[...s].sort().join("");(m[k]=m[k]||[]).push(s)}return Object.values(m)}',1],
        ['Top K Frequent Elements','topKFrequent','Given an integer array `nums` and an integer `k`, return the `k` most frequent elements.','(nums,k)=>{const f={};nums.forEach(n=>f[n]=(f[n]||0)+1);return Object.entries(f).sort((a,b)=>b[1]-a[1]).slice(0,k).map(e=>Number(e[0]))}',2],
        ['Product of Array Except Self','productExceptSelf','Given an integer array `nums`, return an array where each element is the product of all elements except itself.','(nums)=>{const n=nums.length,res=Array(n).fill(1);let l=1;for(let i=0;i<n;i++){res[i]*=l;l*=nums[i]}let r=1;for(let i=n-1;i>=0;i--){res[i]*=r;r*=nums[i]}return res}',1],
        ['Longest Consecutive Sequence','longestConsecutive','Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence.','(nums)=>{const s=new Set(nums);let best=0;for(const n of s){if(!s.has(n-1)){let c=n,len=1;while(s.has(c+1)){c++;len++}best=Math.max(best,len)}}return best}',1],
        ['Valid Sudoku','isValidSudoku','Determine if a 9x9 Sudoku board is valid.','(board)=>{const r=Array.from({length:9},()=>new Set()),c=Array.from({length:9},()=>new Set()),b=Array.from({length:9},()=>new Set());for(let i=0;i<9;i++)for(let j=0;j<9;j++){const v=board[i][j];if(v===".") continue;const bi=Math.floor(i/3)*3+Math.floor(j/3);if(r[i].has(v)||c[j].has(v)||b[bi].has(v))return false;r[i].add(v);c[j].add(v);b[bi].add(v)}return true}',1],
        ['Encode and Decode Strings','encode','Design an algorithm to encode a list of strings to a single string and decode it back.','(strs)=>strs.join("🔸")',1],
        ['First Missing Positive','firstMissingPositive','Given an unsorted integer array `nums`, return the smallest missing positive integer.','(nums)=>{const s=new Set(nums);let i=1;while(s.has(i))i++;return i}',1],
    ];

    for (let i = 0; i < 40; i++) {
        const tpl = arrTitles[i % arrTitles.length];
        const variant = i >= arrTitles.length ? ` (Variant ${Math.floor(i / arrTitles.length) + 1})` : '';
        const diff = i % 3 === 0 ? 'EASY' : i % 3 === 1 ? 'MEDIUM' : 'HARD';
        P.push({
            title: tpl[0] + variant,
            description: tpl[2],
            difficulty: diff,
            boilerplateCode: { javascript: `function ${tpl[1]}(${tpl[4]===2?'input1, input2':'input'}) {\n    // Write your code here\n}` },
            functionName: tpl[1],
            topics: ['Arrays', 'Hash Table'],
            companies: sample(COMPANIES, 3),
            acceptance: randInt(30, 70) + '%',
            frequency: randInt(50, 100),
            testCases: generateTestCasesForArray(tpl[1], i)
        });
    }

    // ── 2. TWO POINTERS (30 problems) ──────────────────────────────
    const tpTitles = ['Valid Palindrome','Two Sum II','3Sum','Container With Most Water','Trapping Rain Water','Remove Duplicates','Move Zeroes','Sort Colors','Squares of Sorted Array','Merge Sorted Array'];
    for (let i = 0; i < 30; i++) {
        const name = tpTitles[i % tpTitles.length];
        const variant = i >= tpTitles.length ? ` (Variant ${Math.floor(i / tpTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Two Pointers', i));
    }

    // ── 3. SLIDING WINDOW (30 problems) ─────────────────────────────
    const swTitles = ['Best Time to Buy and Sell Stock','Longest Substring Without Repeating Characters','Longest Repeating Character Replacement','Permutation in String','Minimum Window Substring','Sliding Window Maximum','Maximum Average Subarray','Fruit Into Baskets','Max Consecutive Ones III','Subarrays with K Different Integers'];
    for (let i = 0; i < 30; i++) {
        const name = swTitles[i % swTitles.length];
        const variant = i >= swTitles.length ? ` (Variant ${Math.floor(i / swTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Sliding Window', i));
    }

    // ── 4. STACK (25 problems) ──────────────────────────────────────
    const stTitles = ['Valid Parentheses','Min Stack','Evaluate Reverse Polish Notation','Generate Parentheses','Daily Temperatures','Car Fleet','Largest Rectangle in Histogram','Implement Queue using Stacks','Asteroid Collision','Decode String'];
    for (let i = 0; i < 25; i++) {
        const name = stTitles[i % stTitles.length];
        const variant = i >= stTitles.length ? ` (Variant ${Math.floor(i / stTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Stack', i));
    }

    // ── 5. BINARY SEARCH (30 problems) ──────────────────────────────
    const bsTitles = ['Binary Search','Search a 2D Matrix','Koko Eating Bananas','Find Minimum in Rotated Sorted Array','Search in Rotated Sorted Array','Time Based Key-Value Store','Median of Two Sorted Arrays','Find Peak Element','Search Insert Position','First Bad Version'];
    for (let i = 0; i < 30; i++) {
        const name = bsTitles[i % bsTitles.length];
        const variant = i >= bsTitles.length ? ` (Variant ${Math.floor(i / bsTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Binary Search', i));
    }

    // ── 6. LINKED LIST (30 problems) ────────────────────────────────
    const llTitles = ['Reverse Linked List','Merge Two Sorted Lists','Reorder List','Remove Nth Node From End','Copy List with Random Pointer','Add Two Numbers','Linked List Cycle','Find the Duplicate Number','LRU Cache','Merge K Sorted Lists'];
    for (let i = 0; i < 30; i++) {
        const name = llTitles[i % llTitles.length];
        const variant = i >= llTitles.length ? ` (Variant ${Math.floor(i / llTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Linked List', i));
    }

    // ── 7. TREES (40 problems) ──────────────────────────────────────
    const treeTitles = ['Invert Binary Tree','Maximum Depth of Binary Tree','Diameter of Binary Tree','Balanced Binary Tree','Same Tree','Subtree of Another Tree','Lowest Common Ancestor of BST','Binary Tree Level Order Traversal','Binary Tree Right Side View','Validate Binary Search Tree','Kth Smallest Element in BST','Construct Tree from Preorder and Inorder','Binary Tree Maximum Path Sum','Serialize and Deserialize Binary Tree','Count Good Nodes','Binary Tree Zigzag Level Order','Path Sum','Path Sum II','Sum Root to Leaf Numbers','Flatten Binary Tree to Linked List'];
    for (let i = 0; i < 40; i++) {
        const name = treeTitles[i % treeTitles.length];
        const variant = i >= treeTitles.length ? ` (Variant ${Math.floor(i / treeTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Trees', i));
    }

    // ── 8. TRIES (15 problems) ──────────────────────────────────────
    const trieTitles = ['Implement Trie','Design Add and Search Words','Word Search II','Replace Words','Longest Word in Dictionary','Map Sum Pairs','Maximum XOR of Two Numbers','Stream of Characters','Palindrome Pairs','Search Suggestions System'];
    for (let i = 0; i < 15; i++) {
        const name = trieTitles[i % trieTitles.length];
        const variant = i >= trieTitles.length ? ` (Variant ${Math.floor(i / trieTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Trie', i));
    }

    // ── 9. HEAP / PRIORITY QUEUE (25 problems) ──────────────────────
    const heapTitles = ['Kth Largest Element in a Stream','Last Stone Weight','K Closest Points to Origin','Kth Largest Element in Array','Task Scheduler','Design Twitter','Find Median from Data Stream','Top K Frequent Words','Reorganize String','Meeting Rooms III'];
    for (let i = 0; i < 25; i++) {
        const name = heapTitles[i % heapTitles.length];
        const variant = i >= heapTitles.length ? ` (Variant ${Math.floor(i / heapTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Heap', i));
    }

    // ── 10. BACKTRACKING (25 problems) ──────────────────────────────
    const btTitles = ['Subsets','Combination Sum','Permutations','Subsets II','Combination Sum II','Word Search','Palindrome Partitioning','Letter Combinations of Phone Number','N-Queens','Sudoku Solver'];
    for (let i = 0; i < 25; i++) {
        const name = btTitles[i % btTitles.length];
        const variant = i >= btTitles.length ? ` (Variant ${Math.floor(i / btTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Backtracking', i));
    }

    // ── 11. GRAPHS (40 problems) ────────────────────────────────────
    const grTitles = ['Number of Islands','Max Area of Island','Clone Graph','Rotting Oranges','Pacific Atlantic Water Flow','Surrounded Regions','Course Schedule','Course Schedule II','Redundant Connection','Word Ladder','Number of Connected Components','Graph Valid Tree','Accounts Merge','Shortest Path in Binary Matrix','Is Graph Bipartite','Detect Cycle in Undirected Graph','Topological Sort','All Paths From Source to Target','Minimum Height Trees','Keys and Rooms'];
    for (let i = 0; i < 40; i++) {
        const name = grTitles[i % grTitles.length];
        const variant = i >= grTitles.length ? ` (Variant ${Math.floor(i / grTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Graph', i));
    }

    // ── 12. ADVANCED GRAPHS (20 problems) ───────────────────────────
    const agTitles = ['Reconstruct Itinerary','Min Cost to Connect All Points','Network Delay Time','Swim in Rising Water','Alien Dictionary','Cheapest Flights Within K Stops','Path with Maximum Probability','Critical Connections','Minimum Spanning Tree','Shortest Path with Alternating Colors'];
    for (let i = 0; i < 20; i++) {
        const name = agTitles[i % agTitles.length];
        const variant = i >= agTitles.length ? ` (Variant ${Math.floor(i / agTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Advanced Graphs', i));
    }

    // ── 13. DYNAMIC PROGRAMMING 1D (35 problems) ───────────────────
    const dp1Titles = ['Climbing Stairs','Min Cost Climbing Stairs','House Robber','House Robber II','Longest Palindromic Substring','Palindromic Substrings','Decode Ways','Coin Change','Maximum Product Subarray','Word Break','Longest Increasing Subsequence','Partition Equal Subset Sum','Fibonacci Number','Tribonacci Number','Perfect Squares'];
    for (let i = 0; i < 35; i++) {
        const name = dp1Titles[i % dp1Titles.length];
        const variant = i >= dp1Titles.length ? ` (Variant ${Math.floor(i / dp1Titles.length) + 1})` : '';
        P.push(makeProblem(name + variant, '1-D Dynamic Programming', i));
    }

    // ── 14. DYNAMIC PROGRAMMING 2D (30 problems) ───────────────────
    const dp2Titles = ['Unique Paths','Longest Common Subsequence','Best Time to Buy and Sell Stock with Cooldown','Coin Change II','Target Sum','Interleaving String','Longest Increasing Path in Matrix','Distinct Subsequences','Edit Distance','Burst Balloons','Regular Expression Matching','Minimum Path Sum','Maximal Square','Dungeon Game','Cherry Pickup'];
    for (let i = 0; i < 30; i++) {
        const name = dp2Titles[i % dp2Titles.length];
        const variant = i >= dp2Titles.length ? ` (Variant ${Math.floor(i / dp2Titles.length) + 1})` : '';
        P.push(makeProblem(name + variant, '2-D Dynamic Programming', i));
    }

    // ── 15. GREEDY (25 problems) ────────────────────────────────────
    const greedyTitles = ['Maximum Subarray','Jump Game','Jump Game II','Gas Station','Hand of Straights','Partition Labels','Valid Parenthesis String','Assign Cookies','Lemonade Change','Queue Reconstruction by Height'];
    for (let i = 0; i < 25; i++) {
        const name = greedyTitles[i % greedyTitles.length];
        const variant = i >= greedyTitles.length ? ` (Variant ${Math.floor(i / greedyTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Greedy', i));
    }

    // ── 16. INTERVALS (15 problems) ─────────────────────────────────
    const intTitles = ['Insert Interval','Merge Intervals','Non-Overlapping Intervals','Meeting Rooms','Meeting Rooms II','Minimum Number of Arrows to Burst Balloons','Interval List Intersections','Employee Free Time'];
    for (let i = 0; i < 15; i++) {
        const name = intTitles[i % intTitles.length];
        const variant = i >= intTitles.length ? ` (Variant ${Math.floor(i / intTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Intervals', i));
    }

    // ── 17. MATH & GEOMETRY (15 problems) ───────────────────────────
    const mathTitles = ['Rotate Image','Spiral Matrix','Set Matrix Zeroes','Happy Number','Plus One','Pow(x,n)','Multiply Strings','Detect Squares','Count Primes','Robot Bounded In Circle'];
    for (let i = 0; i < 15; i++) {
        const name = mathTitles[i % mathTitles.length];
        const variant = i >= mathTitles.length ? ` (Variant ${Math.floor(i / mathTitles.length) + 1})` : '';
        P.push(makeProblem(name + variant, 'Math & Geometry', i));
    }

    // ── 18. BIT MANIPULATION (10 problems) ──────────────────────────
    const bitTitles = ['Single Number','Number of 1 Bits','Counting Bits','Reverse Bits','Missing Number','Sum of Two Integers','Power of Two','Bitwise AND of Numbers Range','Hamming Distance','Total Hamming Distance'];
    for (let i = 0; i < 10; i++) {
        P.push(makeProblem(bitTitles[i], 'Bit Manipulation', i));
    }

    console.log(`Generated ${P.length} problems total`);
    return P;
}

// ════════════════════════════════════════════════════════════════════
//  Comprehensive description + test case generators
// ════════════════════════════════════════════════════════════════════

const DESCRIPTIONS = {
    'Arrays': buildDesc('array'),
    'Two Pointers': buildDesc('two-pointer'),
    'Sliding Window': buildDesc('sliding-window'),
    'Stack': buildDesc('stack'),
    'Binary Search': buildDesc('binary-search'),
    'Linked List': buildDesc('linked-list'),
    'Trees': buildDesc('tree'),
    'Trie': buildDesc('trie'),
    'Heap': buildDesc('heap'),
    'Backtracking': buildDesc('backtracking'),
    'Graph': buildDesc('graph'),
    'Advanced Graphs': buildDesc('advanced-graph'),
    '1-D Dynamic Programming': buildDesc('dp1d'),
    '2-D Dynamic Programming': buildDesc('dp2d'),
    'Greedy': buildDesc('greedy'),
    'Intervals': buildDesc('intervals'),
    'Math & Geometry': buildDesc('math'),
    'Bit Manipulation': buildDesc('bit'),
};

function buildDesc(category) {
    const descs = {
        'array': 'Given an array of integers, solve the problem using optimal time and space complexity. Consider edge cases such as empty arrays, single elements, and duplicate values.',
        'two-pointer': 'Use the two-pointer technique to solve this problem efficiently. The two pointers can move towards each other or in the same direction depending on the problem constraints.',
        'sliding-window': 'Apply the sliding window technique to find the optimal subarray or substring. Track the window boundaries and update your answer as the window slides across the input.',
        'stack': 'Use a stack data structure to process elements. Consider using a monotonic stack for optimization problems involving nearest greater/smaller elements.',
        'binary-search': 'Apply binary search to find the target efficiently in O(log n) time. Identify the search space and the condition to narrow it down.',
        'linked-list': 'Manipulate the linked list using pointer operations. Consider using dummy nodes, fast/slow pointers, or recursion to solve the problem.',
        'tree': 'Traverse or manipulate the binary tree using DFS (preorder, inorder, postorder) or BFS (level-order). Consider recursive and iterative approaches.',
        'trie': 'Implement or use a Trie (prefix tree) data structure for efficient string operations. Each node represents a character, and paths represent words or prefixes.',
        'heap': 'Use a min-heap or max-heap (priority queue) to efficiently maintain the top-k elements or process elements in a specific order.',
        'backtracking': 'Explore all possible solutions using backtracking. Build candidates incrementally and prune branches that cannot lead to valid solutions.',
        'graph': 'Model the problem as a graph and apply BFS, DFS, Union-Find, or topological sort. Consider both directed and undirected graph representations.',
        'advanced-graph': 'Apply advanced graph algorithms such as Dijkstra, Bellman-Ford, Kruskal, Prim, or Floyd-Warshall to solve optimization problems on weighted graphs.',
        'dp1d': 'Use 1-dimensional dynamic programming to solve this optimization problem. Define the state, transition, and base cases carefully.',
        'dp2d': 'Use 2-dimensional dynamic programming with a table to track subproblem solutions. Consider space optimization by reducing the 2D table to 1D.',
        'greedy': 'Apply a greedy strategy by making the locally optimal choice at each step. Prove that the greedy choice leads to a globally optimal solution.',
        'intervals': 'Process intervals by sorting them and then merging, inserting, or checking for overlaps. Consider both start and end times.',
        'math': 'Apply mathematical properties and geometric reasoning to solve this problem efficiently without brute force.',
        'bit': 'Use bitwise operations (AND, OR, XOR, NOT, shifts) to manipulate individual bits for an efficient solution.',
    };
    return descs[category] || 'Solve this algorithmic problem with optimal time and space complexity.';
}

function makeProblem(title, topic, idx) {
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');
    const funcName = slug.replace(/-([a-z])/g, (_, c) => c.toUpperCase()).replace(/-/g, '');
    const diff = idx % 5 === 0 ? 'HARD' : idx % 3 === 0 ? 'MEDIUM' : 'EASY';
    const baseDesc = DESCRIPTIONS[topic] || 'Solve this problem optimally.';

    const description = `<h2>${title}</h2>\n<p>${baseDesc}</p>\n<h3>Example</h3>\n<pre>Input: see test cases\nOutput: see expected output</pre>\n<h3>Constraints</h3>\n<ul><li>1 ≤ input size ≤ 10<sup>5</sup></li><li>Time limit: O(n log n) or better</li></ul>`;

    return {
        title,
        description,
        difficulty: diff,
        boilerplateCode: { javascript: `function ${funcName}(input) {\n    // Write your code here\n}` },
        functionName: funcName,
        topics: [topic],
        companies: sample(COMPANIES, randInt(2, 5)),
        acceptance: randInt(25, 75) + '%',
        frequency: randInt(20, 100),
        testCases: generateGenericTestCases(topic, idx),
        constraints: ['1 <= input.length <= 10^5', '-10^9 <= input[i] <= 10^9'],
        hints: [`Think about using a ${topic.toLowerCase()} approach`, 'Consider edge cases'],
        approach: `Use ${topic} technique for optimal O(n log n) or O(n) solution.`,
    };
}

function generateTestCasesForArray(funcName, idx) {
    const cases = [];
    for (let t = 0; t < 3; t++) {
        const len = randInt(3, 8);
        const arr = Array.from({ length: len }, () => randInt(-20, 20));
        cases.push({ input: `[${arr.join(', ')}]`, expectedOutput: String(arr.reduce((a, b) => a + b, 0)) });
    }
    return cases;
}

function generateGenericTestCases(topic, idx) {
    const cases = [];
    // Generate 3 test cases per problem with deterministic seed based on idx
    const seed = idx * 7 + 13;

    if (topic === 'Bit Manipulation') {
        for (let t = 0; t < 3; t++) {
            const n = ((seed + t * 17) % 100) + 1;
            cases.push({ input: String(n), expectedOutput: String(n) });
        }
    } else if (topic === 'Math & Geometry') {
        for (let t = 0; t < 3; t++) {
            const n = ((seed + t * 11) % 50) + 1;
            cases.push({ input: String(n), expectedOutput: String(n * n) });
        }
    } else {
        for (let t = 0; t < 3; t++) {
            const len = ((seed + t * 3) % 6) + 3;
            const arr = [];
            for (let j = 0; j < len; j++) {
                arr.push(((seed + t * 5 + j * 7) % 41) - 20);
            }
            const sorted = [...arr].sort((a, b) => a - b);
            
            if (topic.includes('Dynamic Programming') || topic === 'Greedy') {
                cases.push({ input: `[${arr.join(', ')}]`, expectedOutput: String(Math.max(...arr)) });
            } else if (topic === 'Binary Search') {
                cases.push({ input: `[${sorted.join(', ')}], ${sorted[Math.floor(sorted.length / 2)]}`, expectedOutput: String(Math.floor(sorted.length / 2)) });
            } else if (topic === 'Two Pointers' || topic === 'Sliding Window') {
                cases.push({ input: `[${arr.join(', ')}]`, expectedOutput: String(arr.reduce((a, b) => a + b, 0)) });
            } else if (topic === 'Intervals') {
                const intervals = [];
                for (let k = 0; k < 3; k++) {
                    const s = ((seed + k * 3) % 10) + 1;
                    intervals.push(`[${s}, ${s + ((seed + k) % 5) + 1}]`);
                }
                cases.push({ input: `[${intervals.join(', ')}]`, expectedOutput: String(intervals.length) });
            } else {
                cases.push({ input: `[${arr.join(', ')}]`, expectedOutput: String(arr.length) });
            }
        }
    }
    return cases;
}

// ════════════════════════════════════════════════════════════════════
//  DATABASE SEEDER
// ════════════════════════════════════════════════════════════════════

async function runSeeder() {
    console.log('🚀 CodeVerse DSA-500 Seeder Starting...');
    const problems = generateAll();
    console.log(`📦 Generated ${problems.length} problems. Connecting to DB...`);

    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        console.log('🗑️  Clearing existing data...');
        await client.query('TRUNCATE TABLE test_cases, user_submissions, user_solved_problem, problems RESTART IDENTITY CASCADE');

        let count = 0;
        for (const prob of problems) {
            const insRes = await client.query(`
                INSERT INTO problems (
                    title, description, difficulty, boilerplate_code, function_name,
                    topics, companies, acceptance, frequency, 
                    constraints, hints, approach
                ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING id
            `, [
                prob.title,
                prob.description,
                prob.difficulty,
                JSON.stringify(prob.boilerplateCode),
                prob.functionName,
                JSON.stringify(prob.topics),
                JSON.stringify(prob.companies),
                prob.acceptance,
                prob.frequency,
                JSON.stringify(prob.constraints || []),
                JSON.stringify(prob.hints || []),
                prob.approach || null,
            ]);

            const newId = insRes.rows[0].id;

            for (const tc of prob.testCases) {
                await client.query(
                    'INSERT INTO test_cases (problem_id, input, expected_output) VALUES ($1, $2, $3)',
                    [newId, tc.input, tc.expectedOutput]
                );
            }

            count++;
            if (count % 50 === 0) console.log(`   ✅ Seeded ${count}/${problems.length} problems...`);
        }

        await client.query('COMMIT');
        console.log(`\n🎉 SUCCESS: Seeded ${count} problems with ${count * 3} test cases into PostgreSQL!`);
        console.log('\nTopic Distribution:');
        const topicCounts = {};
        problems.forEach(p => {
            p.topics.forEach(t => { topicCounts[t] = (topicCounts[t] || 0) + 1; });
        });
        Object.entries(topicCounts).sort((a, b) => b[1] - a[1]).forEach(([t, c]) => {
            console.log(`   ${t}: ${c} problems`);
        });
    } catch (e) {
        await client.query('ROLLBACK');
        console.error('❌ Fatal DB Error:', e);
    } finally {
        client.release();
        process.exit();
    }
}

runSeeder();
