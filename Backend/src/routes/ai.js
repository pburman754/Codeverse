const express = require('express');
const { GoogleGenAI } = require('@google/genai');

const router = express.Router();
let aiClient = null;

router.post('/chat', async (req, res) => {
    try {
        // Initialize client lazily to ensure env vars are loaded
        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({ error: 'Gemini API Key is not configured on the server.' });
        }
        if (!aiClient) {
            aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        }

        const { problemDescription, userCode, language, messages } = req.body;
        
        let systemPrompt = `You are an expert Data Structures and Algorithms tutor. Your name is 'CodeVerse AI'.
The user is currently solving this problem context:
---
${problemDescription || "No description provided."}
---

Their current code (${language || "unknown"}):
---
${userCode ? userCode : "No code written yet."}
---

INSTRUCTIONS:
1. Provide helpful hints, identify logic errors, or guide their approach. 
2. DO NOT GIVE THEM THE FULL SOLUTION under any circumstance.
3. Be concise, encouraging, and format your code snippets cleanly inside markdown blocks.
4. If they ask a generic coding question, relate it back to the problem if possible.
`;

        // Format conversation history
        let conversationText = systemPrompt + "\n\n--- CONVERSATION HISTORY ---\n";
        messages.forEach(msg => {
            conversationText += `${msg.role === 'user' ? 'Student' : 'You'}: ${msg.content}\n`;
        });
        conversationText += "You: ";

        const response = await aiClient.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: conversationText,
        });

        res.json({ reply: response.text });
    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({ error: 'Failed to communicate with AI Tutor.' });
    }
});

module.exports = router;
