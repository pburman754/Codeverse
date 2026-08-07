const express = require('express');
const db = require('../config/db');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// All routes here require authentication
router.use(verifyToken);

// ─── GET /api/users/me/stats ──────────────────────────────────────────────────
router.get('/stats', async (req, res) => {
    try {
        const userId = req.user.id;

        const totalResult = await db.query(
            `SELECT COUNT(*) FROM user_solved_problem WHERE user_id = $1`,
            [userId]
        );

        const easyResult = await db.query(
            `SELECT COUNT(*) FROM user_solved_problem usp
             JOIN problems p ON p.id = usp.problem_id
             WHERE usp.user_id = $1 AND UPPER(p.difficulty) = 'EASY'`,
            [userId]
        );

        const mediumResult = await db.query(
            `SELECT COUNT(*) FROM user_solved_problem usp
             JOIN problems p ON p.id = usp.problem_id
             WHERE usp.user_id = $1 AND UPPER(p.difficulty) = 'MEDIUM'`,
            [userId]
        );

        const hardResult = await db.query(
            `SELECT COUNT(*) FROM user_solved_problem usp
             JOIN problems p ON p.id = usp.problem_id
             WHERE usp.user_id = $1 AND UPPER(p.difficulty) = 'HARD'`,
            [userId]
        );

        return res.json({
            totalSolved: parseInt(totalResult.rows[0].count, 10),
            easySolved: parseInt(easyResult.rows[0].count, 10),
            mediumSolved: parseInt(mediumResult.rows[0].count, 10),
            hardSolved: parseInt(hardResult.rows[0].count, 10),
        });
    } catch (err) {
        console.error('GET /users/me/stats error:', err);
        return res.status(500).json({ message: err.message });
    }
});

// ─── GET /api/users/me/solved ─────────────────────────────────────────────────
router.get('/solved', async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await db.query(
            `SELECT problem_id FROM user_solved_problem WHERE user_id = $1`,
            [userId]
        );

        const ids = result.rows.map(r => r.problem_id);
        return res.json(ids);
    } catch (err) {
        console.error('GET /users/me/solved error:', err);
        return res.status(500).json({ message: err.message });
    }
});

module.exports = router;
