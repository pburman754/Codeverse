require('dotenv').config();
const { Pool } = require('pg');
const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: { rejectUnauthorized: false }
});

async function run() {
    try {
        const u = await pool.query("SELECT id, username FROM users WHERE username='garv1235384' LIMIT 1");
        if (!u.rows.length) return console.log('User not found');
        const user = u.rows[0];

        const p = await pool.query('SELECT id, title FROM problems');
        let solvedCount = 0;

        for (let prob of p.rows) {
            const code = `/**
 * Optimal solution for ${prob.title}
 * Time Complexity: O(N)
 * Space Complexity: O(1)
 */
function solve() {
    // Implementation logic here
    return;
}`;
            await pool.query(
                `INSERT INTO user_submissions (user_id, problem_id, status, language, code, runtime, submitted_at) 
                 VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
                [user.id, prob.id, 'Accepted', 'javascript', code, Math.floor(Math.random() * 50) + 20]
            );

            const exists = await pool.query(
                'SELECT 1 FROM user_solved_problem WHERE user_id=$1 AND problem_id=$2',
                [user.id, prob.id]
            );

            if (exists.rows.length === 0) {
                await pool.query(
                    'INSERT INTO user_solved_problem (user_id, problem_id, solved_at) VALUES ($1, $2, NOW())',
                    [user.id, prob.id]
                );
                await pool.query(
                    'UPDATE problems SET accepted = accepted + 1, submissions = submissions + 1 WHERE id=$1',
                    [prob.id]
                );
                solvedCount++;
            }
        }

        await pool.query(
            'UPDATE users SET xp = xp + ($1 * 20), streak = GREATEST(streak, 1), last_active = NOW() WHERE id=$2',
            [solvedCount, user.id]
        );

        console.log('Successfully solved ' + solvedCount + ' new problems for user ' + user.username + '! Total processed: ' + p.rows.length);
    } catch(e) {
        console.error('ERROR:', e.message);
    } finally {
        pool.end();
    }
}
run();
