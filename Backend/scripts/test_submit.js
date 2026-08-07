const axios = require('axios');

async function runTest() {
    try {
        console.log("1. Registering user...");
        const username = 'u' + Date.now().toString().slice(-10);
        const pwd = 'password123';
        await axios.post('http://localhost:8081/api/auth/register', {
            username: username,
            email: 'test' + Date.now() + '@example.com',
            password: pwd,
            fullName: 'Test User'
        });

        const loginRes = await axios.post('http://localhost:8081/api/auth/login', {
            username: username,
            password: pwd
        });
        const token = loginRes.data.accessToken;
        console.log("Logged in. Token:", token.substring(0, 15) + "...");

        console.log("2. Submitting correct solution to problem 50...");
        const submitRes = await axios.post('http://localhost:8081/api/problems/50/submit', {
            code: 'function mergeSortedArray(input) { return input.reduce((a,b)=>a+b, 0); }',
            language: 'javascript'
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log("Submit passed:", submitRes.data.passed);

        console.log("3. Checking user stats to verify problems solved incremented...");
        const statsRes = await axios.get('http://localhost:8081/api/users/me', {
            headers: { Authorization: `Bearer ${token}` }
        });
        const stats = statsRes.data.baseStats || statsRes.data;
        console.log("User Stats:", stats);
        if (stats.solvedCount > 0 || stats.solved_count > 0) {
            console.log("SUCCESS: Solved count incremented.");
        } else {
            console.error("FAIL: Solved count did not increment.");
        }

    } catch (e) {
        console.error("Error:", e.response ? e.response.data : e.message);
    }
}

runTest();
