-- ============================================================================
-- CodeVerse DSA 500: Database Reset
-- Run this FIRST before seeding problems
-- ============================================================================

TRUNCATE TABLE test_cases, user_submissions, user_solved_problem, problems RESTART IDENTITY CASCADE;

-- Ensure proper enum values exist
DO $$ BEGIN
    -- Nothing to do if enum already exists
END $$;

SELECT 'Database reset complete. Ready for seeding.' AS status;
