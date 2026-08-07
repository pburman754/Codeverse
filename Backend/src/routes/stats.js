const express = require('express');
const db = require('../config/db');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// ── GET /api/stats/dashboard ──────────────────────────────────────────────────
router.get('/dashboard', verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;

        // 1. Get raw user stats (XP, Streak, Last Active)
        const userRow = await db.query('SELECT xp, streak, last_active FROM users WHERE id = $1', [userId]);
        if (userRow.rows.length === 0) return res.status(404).json({ message: "User not found" });
        const userStats = userRow.rows[0];

        // 2. Get total solved count
        const solvedRow = await db.query('SELECT COUNT(*) as exact_count FROM user_solved_problem WHERE user_id = $1', [userId]);
        const totalSolved = parseInt(solvedRow.rows[0].exact_count, 10);

        // 3. Build Skill Radar (Extract Topics from Solved Problems)
        const topicsRow = await db.query(`
            SELECT t AS topic, COUNT(*) as mastery
            FROM user_solved_problem usp
            JOIN problems p ON usp.problem_id = p.id,
            jsonb_array_elements_text(p.topics) t
            WHERE usp.user_id = $1
            GROUP BY t
            ORDER BY mastery DESC
            LIMIT 6
        `, [userId]);
        
        let skillRadar = topicsRow.rows.map(r => ({
            subject: r.topic,
            mastery: parseInt(r.mastery, 10) * 20, // arbitrary multiplier for visual scale
            fullMark: 100
        }));

        // Fill radar with dummy subjects if empty so the chart renders properly
        if (skillRadar.length === 0) {
            skillRadar = [
                { subject: "Arrays", mastery: 0, fullMark: 100 },
                { subject: "Strings", mastery: 0, fullMark: 100 },
                { subject: "Math", mastery: 0, fullMark: 100 },
                { subject: "DP", mastery: 0, fullMark: 100 },
                { subject: "Graphs", mastery: 0, fullMark: 100 }
            ];
        }

        // 4. Activity Heatmap Data
        const heatmapRow = await db.query(`
            SELECT DATE(submitted_at) as date, COUNT(*) as count
            FROM user_submissions
            WHERE user_id = $1 AND submitted_at >= NOW() - INTERVAL '30 days'
            GROUP BY DATE(submitted_at)
            ORDER BY date
        `, [userId]);

        const calendarData = heatmapRow.rows.map(r => ({
            date: new Date(r.date),
            count: parseInt(r.count, 10)
        }));

        res.json({
            xp: userStats.xp || 0,
            streak: userStats.streak || 0,
            lastActive: userStats.last_active,
            totalSolved: totalSolved,
            skillRadar,
            calendarData
        });

    } catch (err) {
        console.error('GET /stats/dashboard error:', err);
        return res.status(500).json({ message: err.message });
    }
});

// ── GET /api/stats/leaderboard ────────────────────────────────────────────────
router.get('/leaderboard', async (req, res) => {
    try {
        const result = await db.query(`
            SELECT id, email, username, full_name, xp, streak 
            FROM users 
            WHERE xp > 0
            ORDER BY xp DESC 
            LIMIT 50
        `);
        
        // Clean out emails for privacy
        const rankings = result.rows.map(r => ({
            id: r.id,
            name: r.full_name || r.username || r.email.split('@')[0], 
            xp: r.xp,
            streak: r.streak
        }));

        res.json(rankings);
    } catch (err) {
        console.error('GET /stats/leaderboard error:', err);
        return res.status(500).json({ message: err.message });
    }
});

// ── GET /api/stats/companies ──────────────────────────────────────────────────
router.get('/companies', verifyToken, async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await db.query(`
            SELECT 
                c AS name, 
                COUNT(DISTINCT p.id) AS total_problems,
                COUNT(DISTINCT usp.problem_id) AS solved_problems
            FROM problems p
            CROSS JOIN LATERAL jsonb_array_elements_text(p.companies) AS c
            LEFT JOIN user_solved_problem usp 
                ON usp.problem_id = p.id AND usp.user_id = $1
            GROUP BY c
            ORDER BY total_problems DESC
        `, [userId]);

        const mapped = result.rows.map(r => ({
            name: r.name,
            totalProblems: parseInt(r.total_problems, 10),
            solvedProblems: parseInt(r.solved_problems, 10),
        }));

        res.json(mapped);
    } catch (err) {
        console.error('GET /stats/companies error:', err);
        return res.status(500).json({ message: err.message });
    }
});

module.exports = router;
