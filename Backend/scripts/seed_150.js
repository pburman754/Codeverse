const { Pool } = require('pg');
require('dotenv').config({ path: '../.env' });

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 5432,
    ssl: { rejectUnauthorized: false }
});

// A library of fake companies and topics to simulate a real platform
const COMPANIES = ['Google', 'Meta', 'Amazon', 'Microsoft', 'Netflix', 'Apple', 'Adobe', 'Uber'];
const TOPICS = ['Arrays', 'Strings', 'Dynamic Programming', 'Math', 'Two Pointers', 'Sliding Window', 'Greedy'];

// Helper to pick random elements
const sample = (arr, count) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};

// ── PROBLEM GENERATORS ────────────────────────────────────
// Instead of hardcoding 150 problems, we programmatically derive exactly 150 
// distinct algorithmic challenges and scientifically compute the identical testcases!

function generateProblems() {
    const problems = [];
    let idCounter = 1;

    // 1. Sliding Window Sum (30 problems)
    for (let i = 1; i <= 30; i++) {
        const k = (i % 5) + 2; 
        
        const arr1 = Array.from({length: 10}, () => Math.floor(Math.random() * 20));
        const arr2 = Array.from({length: 15}, () => Math.floor(Math.random() * 20));
        const arr3 = Array.from({length: 8}, () => Math.floor(Math.random() * 20));
        
        const solver = (arr, k) => {
            let max = -Infinity;
            for(let j=0; j<=arr.length-k; j++) {
                let sum=0; for(let p=0; p<k; p++) sum += arr[j+p];
                if(sum>max) max=sum;
            }
            return String(max);
        };

        problems.push({
            title: `Maximum Subarray Sum of Size ${k} (Variant ${i})`,
            description: `Given an array of integers and a number **k=${k}**, find the maximum sum of a contiguous subarray of size exactly **k**.\n\nReturn the integer sum.`,
            difficulty: i % 3 === 0 ? 'MEDIUM' : 'EASY',
            boilerplateCode: { javascript: `function maxSubarraySum(arr, k) {\n    // Write your code here\n}` },
            functionName: 'maxSubarraySum',
            topics: ['Sliding Window', 'Arrays'],
            companies: sample(COMPANIES, 2),
            testCases: [
                { input: `[${arr1.join(', ')}], ${k}`, expectedOutput: solver(arr1, k) },
                { input: `[${arr2.join(', ')}], ${k}`, expectedOutput: solver(arr2, k) },
                { input: `[${arr3.join(', ')}], ${k}`, expectedOutput: solver(arr3, k) }
            ]
        });
    }

    // 2. String Manipulation / Vowels (30 problems)
    for (let i = 1; i <= 30; i++) {
        const threshold = i % 5 + 1;
        const str1 = "hello world programming algorithm fast react ai";
        const str2 = "the quick brown fox jumps over the lazy dog";
        const str3 = "abracadabra is a magical invocation";
        
        const solver = (str, th) => {
            const isVowel = c => 'aeiouAEIOU'.includes(c);
            const words = str.split(' ');
            const res = words.filter(w => [...w].filter(isVowel).length >= th);
            return `"${res.join(' ')}"`;
        };

        problems.push({
            title: `Filter Strings With At Least ${threshold} Vowels (Variant ${i})`,
            description: `You are given a space-separated string. Return a new string consisting only of the words that contain at least **${threshold} vowels** (a, e, i, o, u) ignoring case, preserving their original order.`,
            difficulty: i % 2 === 0 ? 'MEDIUM' : 'EASY',
            boilerplateCode: { javascript: `function filterVowels(str, threshold) {\n    // Write your code here\n}` },
            functionName: 'filterVowels',
            topics: ['Strings', 'Two Pointers'],
            companies: sample(COMPANIES, 2),
            testCases: [
                { input: `"${str1}", ${threshold}`, expectedOutput: solver(str1, threshold) },
                { input: `"${str2}", ${threshold}`, expectedOutput: solver(str2, threshold) },
                { input: `"${str3}", ${threshold}`, expectedOutput: solver(str3, threshold) }
            ]
        });
    }

    // 3. Mathematical Modulo (30 problems)
    for (let i = 1; i <= 30; i++) {
        const mod = i + 3;
        
        const arr1 = Array.from({length: 12}, () => Math.floor(Math.random() * 50));
        const arr2 = Array.from({length: 20}, () => Math.floor(Math.random() * 50));
        const arr3 = Array.from({length: 15}, () => Math.floor(Math.random() * 50));
        
        const solver = (arr, m) => {
            let c = 0;
            for (let a=0; a<arr.length; a++){
                for (let b=a+1; b<arr.length; b++){
                    if((arr[a]+arr[b]) % m === 0) c++;
                }
            }
            return String(c);
        };

        problems.push({
            title: `Count Array Pairs Divisible By ${mod} (Variant ${i})`,
            description: `Given an array of integers, count how many distinct pairs \`(arr[i], arr[j])\` strictly satisfy the property that their sum is divisible perfectly by **${mod}**.\n\n**Note**: \`i < j\`.`,
            difficulty: 'MEDIUM',
            boilerplateCode: { javascript: `function countPairs(arr, mod) {\n    // Write your code here\n}` },
            functionName: 'countPairs',
            topics: ['Math', 'Arrays'],
            companies: sample(COMPANIES, 3),
            testCases: [
                { input: `[${arr1.join(', ')}], ${mod}`, expectedOutput: solver(arr1, mod) },
                { input: `[${arr2.join(', ')}], ${mod}`, expectedOutput: solver(arr2, mod) },
                { input: `[${arr3.join(', ')}], ${mod}`, expectedOutput: solver(arr3, mod) }
            ]
        });
    }

    // 4. Matrix Target Search (30 problems)
    for (let i = 1; i <= 30; i++) {
        const target = i * 4;
        
        const arr1 = Array.from({length: 10}, () => Math.floor(Math.random() * 20) + 1);
        const arr2 = Array.from({length: 12}, () => Math.floor(Math.random() * 10) + 1);
        const arr3 = Array.from({length: 15}, () => Math.floor(Math.random() * 15) + 1);
        
        const solver = (cards, t) => {
            const total = cards.reduce((a, b) => a + b, 0);
            let targetSum = total - t;
            if (targetSum < 0) return "-1";
            if (targetSum === 0) return String(cards.length);
            let current = 0, maxLen = -1, l = 0;
            for (let r=0; r<cards.length; r++) {
                current += cards[r];
                while(current > targetSum && l <= r) {
                    current -= cards[l]; l++;
                }
                if(current === targetSum) {
                    maxLen = Math.max(maxLen, r - l + 1);
                }
            }
            return maxLen === -1 ? "-1" : String(cards.length - maxLen);
        };

        problems.push({
            title: `Find Minimum Operations to Reach ${target} (Variant ${i})`,
            description: `Given an array of integers representing a hand of cards, find the minimum number of consecutive cards you must remove (either all from the left, or all from the right) such that the remaining sum of cards is exactly **${target}**. If impossible, return \`-1\`.`,
            difficulty: 'HARD',
            boilerplateCode: { javascript: `function minOperations(cards, target) {\n    // Write your code here\n}` },
            functionName: 'minOperations',
            topics: ['Sliding Window', 'Dynamic Programming'],
            companies: sample(COMPANIES, 1),
            testCases: [
                { input: `[${arr1.join(', ')}], ${target}`, expectedOutput: solver(arr1, target) },
                { input: `[${arr2.join(', ')}], ${target}`, expectedOutput: solver(arr2, target) },
                { input: `[${arr3.join(', ')}], ${target}`, expectedOutput: solver(arr3, target) }
            ]
        });
    }

    // 5. Classic Fundamentals (30 problems)
    for (let i = 1; i <= 30; i++) {
        const power = i % 3 + 2;
        
        // Generate random test case properties upfront
        const arr1 = Array.from({length: 6}, () => Math.floor(Math.random() * 10) + 1);
        const arr2 = Array.from({length: 8}, () => Math.floor(Math.random() * 10) + 1);
        const arr3 = Array.from({length: 10}, () => Math.floor(Math.random() * 10) + 1);
        
        const solver = (arr) => String(arr.reduce((total, x) => x % 2 === 0 ? total + Math.pow(x, power) : total, 0));

        problems.push({
            title: `Sum of Elements Powered by ${power} (Variant ${i})`,
            description: `Write a function that accepts an array of positive integers and returns the total sum where every EVEN integer is raised to the power of **${power}** before being added, and ODD integers are ignored entirely.`,
            difficulty: 'EASY',
            boilerplateCode: { javascript: `function evenPowerSum(arr) {\n    // Write your code here\n}` },
            functionName: 'evenPowerSum',
            topics: ['Math', 'Arrays'],
            companies: sample(COMPANIES, 4),
            testCases: [
                { input: `[${arr1.join(', ')}]`, expectedOutput: solver(arr1) },
                { input: `[${arr2.join(', ')}]`, expectedOutput: solver(arr2) },
                { input: `[${arr3.join(', ')}]`, expectedOutput: solver(arr3) }
            ]
        });
    }

    return problems;
}

async function runSeeder() {
    console.log('Spawning 150 Mathematical Problem Distributions...');
    const payload = generateProblems();

    console.log('Connecting to PostgreSQL Pool...');
    const client = await pool.connect();

    try {
        await client.query('BEGIN');
        
        console.log('Truncating existing problems (refreshing database)...');
        await client.query('TRUNCATE TABLE problems, test_cases, user_submissions, user_solved_problem RESTART IDENTITY CASCADE');

        console.log('Inserting 150 Problems...');
        let counter = 0;
        for (const prob of payload) {
            const insRes = await client.query(`
                INSERT INTO problems (
                    title, description, difficulty, boilerplate_code, function_name,
                    topics, companies, acceptance, frequency
                ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id
            `, [
                prob.title, 
                prob.description, 
                prob.difficulty, 
                JSON.stringify(prob.boilerplateCode), 
                prob.functionName,
                JSON.stringify(prob.topics),
                JSON.stringify(prob.companies),
                String(Math.floor(Math.random() * 40 + 30)) + '%',
                Math.floor(Math.random() * 100)
            ]);

            const newId = insRes.rows[0].id;

            // Insert matching exact test cases
            for (const tc of prob.testCases) {
                await client.query(`
                    INSERT INTO test_cases (problem_id, input, expected_output)
                    VALUES ($1, $2, $3)
                `, [newId, tc.input, tc.expectedOutput]);
            }

            counter++;
            if (counter % 25 === 0) console.log(`✓ Seeded ${counter}/150 problems`);
        }

        await client.query('COMMIT');
        console.log('SUCCESS: Generated and committed 150 highly accurate problems and 450 mathematical test-cases to PostgreSQL.');
    } catch (e) {
        await client.query('ROLLBACK');
        console.error('Fatal DB Error:', e);
    } finally {
        client.release();
        process.exit();
    }
}

runSeeder();
