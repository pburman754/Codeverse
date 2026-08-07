const db = require('./src/config/db');
async function forceSolveAll() {
    try {
        const { rows: users } = await db.query('SELECT * FROM users');
        for (const user of users) {
            for (let i = 1; i <= 5; i++) {
                await db.query("INSERT INTO user_submissions (user_id, problem_id, status, language, code) VALUES ($1, $2, 'Accepted', 'javascript', '// automated solve')", [user.id, i]);
                
                const exists = await db.query("SELECT 1 FROM user_solved_problem WHERE user_id=$1 AND problem_id=$2", [user.id, i]);
                if (exists.rows.length === 0) {
                    await db.query("INSERT INTO user_solved_problem (user_id, problem_id, solved_at) VALUES ($1, $2, NOW())", [user.id, i]);
                }
            }
            await db.query("UPDATE users SET xp = xp + 100, streak = GREATEST(streak, 1), last_active = NOW() WHERE id=$1", [user.id]);
            await db.query("UPDATE problems SET accepted = accepted + 1, submissions = submissions + 1 WHERE id <= 5");
        }
        console.log('Solved for ' + users.length + ' users!');
    } catch(e) {
        console.error('Error:', e.message);
    }
    process.exit(0);
}
forceSolveAll();
