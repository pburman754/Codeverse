const express = require('express');
const axios = require('axios');
const db = require('../config/db');
const { verifyToken } = require('../middleware/auth');
const { buildDriverCode } = require('../utils/codeDriver');

const router = express.Router();
const EXECUTOR_URL = process.env.EXECUTOR_URL || 'http://localhost:3000/execute';

// ─── Helper: call code execution server ──────────────────────────────────────
async function executeCode(code, language, stdin) {
    const response = await axios.post(EXECUTOR_URL, { code, language, stdin }, { timeout: 30000 });
    return {
        output: response.data.output || '',
        error: response.data.error || '',
    };
}

// ─── Helper: parse acceptance string → number ─────────────────────────────────
function parseAcceptance(acceptance) {
    if (!acceptance) return null;
    try {
        return parseFloat(String(acceptance).replace('%', '').trim());
    } catch {
        return null;
    }
}

// ─── Helper: smart output comparison ─────────────────────────────────────────
function normalizeOutput(raw) {
    if (raw === null || raw === undefined) return '';
    let s = String(raw).trim();
    // Remove surrounding double quotes for string results like "\"hello\""
    if (s.startsWith('"') && s.endsWith('"')) {
        s = s.slice(1, -1);
    }
    // Normalize whitespace inside arrays/objects
    s = s.replace(/\s+/g, '');
    return s;
}

function normalizeAndCompare(actual, expected) {
    const normActual = normalizeOutput(actual);
    const normExpected = normalizeOutput(expected);
    if (normActual === normExpected) return true;
    // Also try: parse both as JSON and deep-compare
    try {
        const a = JSON.parse(actual);
        const e = JSON.parse(expected);
        return JSON.stringify(a) === JSON.stringify(e);
    } catch (_) {}
    // Case-insensitive for booleans
    if (normActual.toLowerCase() === normExpected.toLowerCase()) return true;
    return false;
}

// ─── Helper: build lightweight problem list row ───────────────────────────────
function toLightDto(p) {
    return {
        id: p.id,
        title: p.title,
        difficulty: p.difficulty,
        topics: p.topics,
        submissions: p.submissions,
        accepted: p.accepted,
        acceptance: parseAcceptance(p.acceptance),
        functionName: p.function_name,
        companies: p.companies,
        frequency: p.frequency,
        likes: p.likes,
        dislikes: p.dislikes,
    };
}

// ─── GET /api/problems/patterns ───────────────────────────────────────────────
router.get('/patterns', async (req, res) => {
    try {
        const result = await db.query(
            `SELECT t AS topic, COUNT(*) AS count
             FROM problems p,
             jsonb_array_elements_text(p.topics) t
             GROUP BY t`
        );
        const counts = {};
        for (const row of result.rows) {
            counts[row.topic] = parseInt(row.count, 10);
        }
        return res.json(counts);
    } catch (err) {
        console.error('GET /patterns error:', err);
        return res.status(500).json({ message: err.message });
    }
});

// ─── GET /api/problems ────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
    try {
        const result = await db.query(
            `SELECT id, title, difficulty, topics, submissions, accepted, acceptance,
                    function_name, companies, frequency, likes, dislikes
             FROM problems
             ORDER BY id`
        );
        return res.json(result.rows.map(toLightDto));
    } catch (err) {
        console.error('GET /problems error:', err);
        return res.status(500).json({ message: err.message });
    }
});

// ─── GET /api/problems/:id ────────────────────────────────────────────────────
router.get('/:id(\\d+)', async (req, res) => {
    try {
        const { id } = req.params;

        // Fetch problem
        const probResult = await db.query('SELECT * FROM problems WHERE id = $1', [id]);
        if (probResult.rows.length === 0) {
            return res.status(404).json({ message: 'Problem not found' });
        }
        const problem = probResult.rows[0];

        // Fetch test cases
        const tcResult = await db.query(
            'SELECT id, input, expected_output FROM test_cases WHERE problem_id = $1 ORDER BY id',
            [id]
        );

        const testCases = tcResult.rows.map(tc => ({
            id: tc.id,
            input: tc.input,
            expectedOutput: tc.expected_output,
        }));

        return res.json({
            id: problem.id,
            title: problem.title,
            description: problem.description,
            difficulty: problem.difficulty,
            boilerplateCode: problem.boilerplate_code,
            functionName: problem.function_name,
            testCases,
            acceptance: parseAcceptance(problem.acceptance),
            examples: problem.examples,
            constraints: problem.constraints,
            hints: problem.hints,
            topics: problem.topics,
            similarQuestions: problem.similar_questions,
            companies: problem.companies,
            frequency: problem.frequency,
            likes: problem.likes,
            dislikes: problem.dislikes,
            submissions: problem.submissions,
            accepted: problem.accepted,
            approach: problem.approach,
        });
    } catch (err) {
        console.error('GET /problems/:id error:', err);
        return res.status(500).json({ message: err.message });
    }
});

// ─── POST /api/problems/:id/submission ───────────────────────────────────────
router.post('/:id(\\d+)/submission', async (req, res) => {
    try {
        const { id } = req.params;
        const { passed } = req.body;

        const result = await db.query('SELECT submissions, accepted FROM problems WHERE id = $1', [id]);
        if (result.rows.length === 0) return res.status(404).json({ message: 'Problem not found' });

        const { submissions, accepted } = result.rows[0];
        const newSubmissions = (submissions || 0) + 1;
        const newAccepted = passed ? (accepted || 0) + 1 : (accepted || 0);

        await db.query(
            'UPDATE problems SET submissions = $1, accepted = $2 WHERE id = $3',
            [newSubmissions, newAccepted, id]
        );

        return res.json({ success: true, message: passed ? 'Accepted' : 'Wrong Answer' });
    } catch (err) {
        console.error('POST /submission error:', err);
        return res.status(500).json({ message: err.message });
    }
});

// ─── POST /api/problems/:id/run  (single test case) ──────────────────────────
router.post('/:id(\\d+)/run', async (req, res) => {
    try {
        const { id } = req.params;
        const { code, language, stdin } = req.body;

        const probResult = await db.query('SELECT function_name FROM problems WHERE id = $1', [id]);
        if (probResult.rows.length === 0) return res.status(404).json({ message: 'Problem not found' });

        const functionName = probResult.rows[0].function_name || 'solve';

        // Parse the single test case from stdin
        let testCases;
        try {
            testCases = JSON.parse(`[${stdin}]`);
        } catch {
            testCases = [stdin];
        }

        const { finalCode, stdin: stdinPayload } = buildDriverCode(code, language, testCases, functionName);

        console.log(`Running single test for problem ${id}. Language: ${language}`);
        const execResult = await executeCode(finalCode, language, stdinPayload);

        const result = { stdout: '', stderr: '' };

        if (execResult.error && execResult.error.trim()) {
            result.stderr = execResult.error.trim();
        } else if (execResult.output && execResult.output.trim()) {
            try {
                const parsed = JSON.parse(execResult.output.trim());
                if (Array.isArray(parsed) && parsed.length > 0) {
                    result.stdout = JSON.stringify(parsed[0]);
                } else {
                    result.stdout = execResult.output.trim();
                }
            } catch {
                result.stdout = execResult.output.trim();
            }
        }

        return res.json(result);
    } catch (err) {
        console.error('POST /run error:', err.message);
        return res.json({ stdout: '', stderr: err.message });
    }
});

// ─── POST /api/problems/:id/execute  (all test cases) ────────────────────────
router.post('/:id(\\d+)/execute', async (req, res) => {
    try {
        const { id } = req.params;
        const { code, language } = req.body;

        // Get problem + test cases
        const probResult = await db.query('SELECT function_name FROM problems WHERE id = $1', [id]);
        if (probResult.rows.length === 0) return res.status(404).json({ message: 'Problem not found' });
        const functionName = probResult.rows[0].function_name || 'solve';

        const tcResult = await db.query(
            'SELECT input, expected_output FROM test_cases WHERE problem_id = $1 ORDER BY id',
            [id]
        );
        const testCaseRows = tcResult.rows;

        // Parse all test case inputs
        const parsedInputs = testCaseRows.map(tc => {
            try { return JSON.parse(`[${tc.input}]`); } catch { return tc.input; }
        });

        const { finalCode, stdin } = buildDriverCode(code, language, parsedInputs, functionName);

        console.log(`Running all tests for problem ${id}. Language: ${language}`);
        const execResult = await executeCode(finalCode, language, stdin);

        const results = [];

        if (execResult.error && execResult.error.trim()) {
            // Execution / compile error — propagate to all test cases
            for (const tc of testCaseRows) {
                results.push({
                    input: tc.input,
                    expectedOutput: tc.expected_output,
                    stdout: '',
                    stderr: execResult.error.trim(),
                    passed: false,
                });
            }
        } else if (execResult.output && execResult.output.trim()) {
            try {
                const outputArray = JSON.parse(execResult.output.trim());
                for (let i = 0; i < testCaseRows.length; i++) {
                    const tc = testCaseRows[i];
                    const actualRaw = i < outputArray.length ? JSON.stringify(outputArray[i]) : '';
                    const passed = normalizeAndCompare(actualRaw, tc.expected_output || '');
                    results.push({
                        input: tc.input,
                        expectedOutput: tc.expected_output,
                        stdout: actualRaw,
                        stderr: '',
                        passed,
                    });
                }
            } catch {
                for (const tc of testCaseRows) {
                    results.push({
                        input: tc.input,
                        expectedOutput: tc.expected_output,
                        stdout: execResult.output.trim(),
                        stderr: 'Failed to parse output',
                        passed: false,
                    });
                }
            }
        } else {
            for (const tc of testCaseRows) {
                results.push({
                    input: tc.input,
                    expectedOutput: tc.expected_output,
                    stdout: '',
                    stderr: 'No output received',
                    passed: false,
                });
            }
        }

        return res.json({ results });
    } catch (err) {
        console.error('POST /execute error:', err.message);
        return res.json({ results: [], error: err.message });
    }
});

// ─── POST /api/problems/:id/submit ───────────────────────────────────────────
router.post('/:id(\\d+)/submit', async (req, res) => {
    try {
        const { id } = req.params;
        const { code, language } = req.body;

        // Reuse execute logic
        const probResult = await db.query('SELECT function_name FROM problems WHERE id = $1', [id]);
        if (probResult.rows.length === 0) return res.status(404).json({ message: 'Problem not found' });
        const functionName = probResult.rows[0].function_name || 'solve';

        const tcResult = await db.query(
            'SELECT input, expected_output FROM test_cases WHERE problem_id = $1 ORDER BY id',
            [id]
        );
        const testCaseRows = tcResult.rows;
        const parsedInputs = testCaseRows.map(tc => {
            try { return JSON.parse(`[${tc.input}]`); } catch { return tc.input; }
        });

        const { finalCode, stdin } = buildDriverCode(code, language, parsedInputs, functionName);
        const execResult = await executeCode(finalCode, language, stdin);

        const results = [];
        let allPassed = false;

        if (execResult.error && execResult.error.trim()) {
            for (const tc of testCaseRows) {
                results.push({ input: tc.input, expectedOutput: tc.expected_output, stdout: '', stderr: execResult.error.trim(), passed: false });
            }
        } else if (execResult.output && execResult.output.trim()) {
            try {
                const outputArray = JSON.parse(execResult.output.trim());
                for (let i = 0; i < testCaseRows.length; i++) {
                    const tc = testCaseRows[i];
                    const actualRaw = i < outputArray.length ? JSON.stringify(outputArray[i]) : '';
                    const passed = normalizeAndCompare(actualRaw, tc.expected_output || '');
                    results.push({ input: tc.input, expectedOutput: tc.expected_output, stdout: actualRaw, stderr: '', passed });
                }
                allPassed = results.every(r => r.passed);
            } catch {
                for (const tc of testCaseRows) {
                    results.push({ input: tc.input, expectedOutput: tc.expected_output, stdout: execResult.output.trim(), stderr: 'Failed to parse output', passed: false });
                }
            }
        } else {
            for (const tc of testCaseRows) {
                results.push({ input: tc.input, expectedOutput: tc.expected_output, stdout: '', stderr: 'No output received', passed: false });
            }
        }

        // ── Update submission stats ───────────────────────────────────────────
        const statsRow = await db.query('SELECT submissions, accepted FROM problems WHERE id = $1', [id]);
        if (statsRow.rows.length > 0) {
            const { submissions, accepted } = statsRow.rows[0];
            await db.query(
                'UPDATE problems SET submissions = $1, accepted = $2 WHERE id = $3',
                [(submissions || 0) + 1, allPassed ? (accepted || 0) + 1 : (accepted || 0), id]
            );
        }

        // ── Gamification Engine: Record submission & manage XP ─────────────────
        const authHeader = req.headers['authorization'];
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const jwt = require('jsonwebtoken');
            const JWT_SECRET = process.env.JWT_SECRET;
            if (JWT_SECRET) {
                try {
                const decoded = jwt.verify(authHeader.split(' ')[1], JWT_SECRET);
                const userId = decoded.id;
                
                // 1. Log the concrete submission attempt
                const status = allPassed ? 'Accepted' : 'Wrong Answer';
                await db.query(
                    'INSERT INTO user_submissions (user_id, problem_id, status, language, code) VALUES ($1, $2, $3, $4, $5)',
                    [userId, id, status, language, code]
                );

                // 2. Award XP and Increment solved problem if it passed and wasn't solved before
                if (allPassed) {
                    const exists = await db.query(
                        'SELECT 1 FROM user_solved_problem WHERE user_id = $1 AND problem_id = $2',
                        [userId, id]
                    );
                    
                    if (exists.rows.length === 0) {
                        // First time solving! Insert solved record
                        await db.query(
                            'INSERT INTO user_solved_problem (user_id, problem_id, solved_at) VALUES ($1, $2, NOW())',
                            [userId, id]
                        );

                        // Calculate XP based on difficulty
                        const diffRow = await db.query('SELECT difficulty FROM problems WHERE id = $1', [id]);
                        let xpAward = 10; // Default
                        if (diffRow.rows.length > 0) {
                            const diff = diffRow.rows[0].difficulty;
                            if (diff === 'Medium') xpAward = 20;
                            if (diff === 'Hard') xpAward = 30;
                        }

                        // Check Streak & Update User
                        const userRow = await db.query('SELECT last_active, streak, xp FROM users WHERE id = $1', [userId]);
                        if (userRow.rows.length > 0) {
                            const user = userRow.rows[0];
                            let newStreak = user.streak || 0;
                            const lastActive = user.last_active ? new Date(user.last_active) : null;
                            const now = new Date();
                            
                            if (!lastActive) {
                                newStreak = 1;
                            } else {
                                const msInDay = 1000 * 60 * 60 * 24;
                                const diffDays = Math.floor((now - lastActive) / msInDay);
                                if (diffDays === 1) {
                                    newStreak += 1;
                                } else if (diffDays > 1) {
                                    newStreak = 1; // reset streak
                                }
                                // if diffDays === 0, streak maintains
                            }

                            await db.query(
                                'UPDATE users SET xp = xp + $1, streak = $2, last_active = NOW() WHERE id = $3',
                                [xpAward, newStreak, userId]
                            );
                        }
                    }
                }
            } catch (authErr) {
                console.error("Auth error during submission logging:", authErr.message);
            }
        }
    }

        return res.json({ passed: allPassed, results });
    } catch (err) {
        console.error('POST /submit error:', err.message);
        return res.status(400).json({ message: err.message });
    }
});

// ─── POST /api/problems  (create) ────────────────────────────────────────────
router.post('/', async (req, res) => {
    try {
        const {
            title, description, difficulty, boilerplateCode, functionName,
            testCases, acceptance, examples, constraints, hints, topics,
            similarQuestions, companies, frequency, likes, dislikes, approach,
        } = req.body;

        const result = await db.query(
            `INSERT INTO problems
               (title, description, difficulty, boilerplate_code, function_name,
                acceptance, examples, constraints, hints, topics,
                similar_questions, companies, frequency, likes, dislikes, approach)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
             RETURNING id`,
            [
                title, description, difficulty,
                JSON.stringify(boilerplateCode || {}),
                functionName,
                acceptance,
                JSON.stringify(examples || []),
                JSON.stringify(constraints || []),
                JSON.stringify(hints || []),
                JSON.stringify(topics || []),
                JSON.stringify(similarQuestions || []),
                JSON.stringify(companies || []),
                frequency,
                likes,
                dislikes,
                approach,
            ]
        );

        const newId = result.rows[0].id;

        // Insert test cases
        if (Array.isArray(testCases)) {
            for (const tc of testCases) {
                await db.query(
                    'INSERT INTO test_cases (problem_id, input, expected_output) VALUES ($1, $2, $3)',
                    [newId, tc.input, tc.expectedOutput || tc.expected_output]
                );
            }
        }

        return res.json({ id: newId, message: 'Problem created' });
    } catch (err) {
        console.error('POST /problems error:', err.message);
        return res.status(500).json({ message: err.message });
    }
});

module.exports = router;
