const axios = require('axios');
const fs = require('fs');

const HEADERS = {
    'Content-Type': 'application/json',
    'Referer': 'https://leetcode.com',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
};

function extractOutputsFromHTML(html) {
    if (!html) return [];
    const outputs = [];
    
    const patterns = [
        /<strong[^>]*>Output:<\/strong>\s*([^<\n]+)/gi,
        /<strong[^>]*>Output:\s*<\/strong>\s*([^<\n]+)/gi,
        /Output:\s*<strong[^>]*>([^<]+)<\/strong>/gi,
        /Output:\s*<code[^>]*>([^<]+)<\/code>/gi,
        /\bOutput:\s*([^\n<]+)/gi,
    ];

    let found = false;
    for (const pattern of patterns) {
        let match;
        const tempOutputs = [];
        while ((match = pattern.exec(html)) !== null) {
            let val = match[1].trim()
                .replace(/&quot;/g, '"')
                .replace(/&#39;/g, "'")
                .replace(/&amp;/g, '&')
                .replace(/&lt;/g, '<')
                .replace(/&gt;/g, '>')
                .replace(/<[^>]*>/g, '') 
                .trim();
            if (val && val !== ':') {
                tempOutputs.push(val);
            }
        }
        if (tempOutputs.length > 0) {
            for (const o of tempOutputs) outputs.push(o);
            found = true;
            break;
        }
    }
    return [...new Set(outputs)];
}

async function testExtraction() {
    const res = await axios.post('https://leetcode.com/graphql', {
        query: `query q($titleSlug: String!) {
            question(titleSlug: $titleSlug) {
                exampleTestcases
                content
            }
        }`,
        variables: { titleSlug: 'search-a-2d-matrix' }
    }, { headers: HEADERS });
    
    const question = res.data.data.question;
    const result = {
      extractedOutputs: extractOutputsFromHTML(question.content),
      exampleTestcases: question.exampleTestcases,
      rawHTML: question.content.substring(0, 1000)
    };
    fs.writeFileSync('extract_out.json', JSON.stringify(result, null, 2));
}

testExtraction();
