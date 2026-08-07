require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const problemRoutes = require('./routes/problems');
const userStatsRoutes = require('./routes/userStats');
const statsRoutes = require('./routes/stats');
const aiRoutes = require('./routes/ai');

const http = require('http');
const { initializeSockets } = require('./socket');

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 8081;
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

// Initialize Socket.io on the shared HTTP server
initializeSockets(server);

// ─── Middleware ────────────────────────────────────────────────────────────────
const allowedOrigins = process.env.FRONTEND_URLS 
    ? process.env.FRONTEND_URLS.split(',').map(u => u.trim())
    : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'];

app.use(cors({
    origin: allowedOrigins,
    credentials: true,
}));
app.use(express.json({ limit: '10mb' }));

app.use(helmet({ crossOriginResourcePolicy: false })); // Allow cross-origin to frontend
app.use(compression({ level: 6, threshold: 0 })); // GZIP all JSON payloads

const apiLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 120, // Strict API limit: 120 req/min
    message: { message: 'Too many requests, please try again later.' }
});
app.use('/api', apiLimiter);

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/problems', problemRoutes);
app.use('/api/users/me', userStatsRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/ai', aiRoutes);

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'codeverse-backend-node', port: PORT });
});

// ─── Global error handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ message: err.message || 'Internal server error' });
});

server.listen(PORT, () => {
    console.log(`✅ CodeVerse Node.js Backend running on http://localhost:${PORT}`);
});
