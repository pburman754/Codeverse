const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) console.warn("WARNING: JWT_SECRET environment variable is not explicitly set.");
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// ─── POST /api/auth/login ─────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required' });
        }

        // Allow login by username OR email
        const result = await db.query(
            'SELECT * FROM users WHERE username = $1 OR email = $1 LIMIT 1',
            [username]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const user = result.rows[0];
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const payload = { id: user.id, username: user.username, email: user.email };
        const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

        console.log(`Login successful for user: ${user.username}`);

        return res.json({
            accessToken,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                fullName: user.full_name,
                skillLevel: user.skill_level,
            },
        });
    } catch (err) {
        console.error('Login error:', err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

// ─── POST /api/auth/register ──────────────────────────────────────────────────
router.post('/register', async (req, res) => {
    try {
        const { username, email, password, fullName, skillLevel } = req.body;

        if (!username || !email || !password || !fullName) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }

        // Check duplicate username
        const usernameCheck = await db.query('SELECT id FROM users WHERE username = $1', [username]);
        if (usernameCheck.rows.length > 0) {
            return res.status(400).json({ success: false, message: 'Error: Username is already taken!' });
        }

        // Check duplicate email
        const emailCheck = await db.query('SELECT id FROM users WHERE email = $1', [email]);
        if (emailCheck.rows.length > 0) {
            return res.status(400).json({ success: false, message: 'Error: Email is already in use!' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            `INSERT INTO users (username, email, password, full_name, skill_level)
             VALUES ($1, $2, $3, $4, $5)`,
            [username, email, hashedPassword, fullName, skillLevel || 'beginner']
        );

        console.log(`New user registered: ${username}`);
        return res.json({ success: true, message: 'User registered successfully!' });
    } catch (err) {
        console.error('Register error:', err);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

// ─── GET /api/auth/me ─────────────────────────────────────────────────────────
router.get('/me', verifyToken, async (req, res) => {
    try {
        const result = await db.query(
            'SELECT id, username, email, full_name, skill_level FROM users WHERE id = $1',
            [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        const user = result.rows[0];
        return res.json({
            id: user.id,
            username: user.username,
            email: user.email,
            fullName: user.full_name,
            skillLevel: user.skill_level,
        });
    } catch (err) {
        console.error('Auth/me error:', err);
        return res.status(500).json({ message: 'Internal server error' });
    }
});

module.exports = router;
