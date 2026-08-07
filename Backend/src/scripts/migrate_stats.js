require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'aws-1-ap-southeast-1.pooler.supabase.com',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'postgres',
  user: process.env.DB_USER || 'postgres.vfrqhbhkawmfacjenjiy',
  password: process.env.DB_PASSWORD,
  ssl: { rejectUnauthorized: false }
});

async function migrate() {
    console.log("Starting Gamification Schema Migration...");
    try {
        // 1. Add XP, streak, and last_active to users
        await pool.query(`
            ALTER TABLE users 
            ADD COLUMN IF NOT EXISTS xp INTEGER DEFAULT 0,
            ADD COLUMN IF NOT EXISTS streak INTEGER DEFAULT 0,
            ADD COLUMN IF NOT EXISTS last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
        `);
        console.log("Updated users table with XP and Streak columns.");

        // 2. Create user_submissions to track deep metrics
        await pool.query(`
            CREATE TABLE IF NOT EXISTS user_submissions (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
                problem_id INTEGER REFERENCES problems(id) ON DELETE CASCADE,
                status VARCHAR(50) NOT NULL,
                language VARCHAR(50) NOT NULL,
                code TEXT,
                runtime VARCHAR(50),
                submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);
        console.log("Created user_submissions table.");
        
        console.log("Migration successful!");
    } catch (error) {
        console.error("Migration failed:", error);
    } finally {
        pool.end();
    }
}

migrate();
