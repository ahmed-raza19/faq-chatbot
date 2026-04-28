const express = require('express');
const cors = require('cors');
const faqData = require('./faq.json');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Basic text preprocessing helper
const cleanText = (text) => {
    return text.toLowerCase().replace(/[^\w\s]/gi, '').split(/\s+/);
};

// Basic route to check if server is running in the browser
app.get('/', (req, res) => {
    res.send('Calder FAQ Chatbot API is running! Use POST /api/chat to interact.');
});

// Retrieval Mechanism Route
app.post('/api/chat', (req, res) => {
    const userQuery = req.body.query;

    if (!userQuery) {
        return res.status(400).json({ error: "Please provide a query." });
    }

    const queryTokens = cleanText(userQuery);
    let bestMatch = null;
    let highestScore = 0;

    // Keyword matching logic
    faqData.forEach(faq => {
        let score = 0;
        faq.keywords.forEach(keyword => {
            if (queryTokens.includes(keyword.toLowerCase())) {
                score++;
            }
        });

        if (score > highestScore) {
            highestScore = score;
            bestMatch = faq;
        }
    });

    // Handle cases where no relevant answer is found
    if (highestScore === 0) {
        return res.json({
            response: "I'm sorry, I couldn't find an answer to that in my database. Could you try rephrasing your question?",
            matchScore: 0
        });
    }

    // Return the most relevant response
    return res.json({
        response: bestMatch.answer,
        matchScore: highestScore,
        matchedQuestion: bestMatch.question
    });
});

app.listen(PORT, () => {
    console.log(`Calder FAQ Chatbot running on http://localhost:${PORT}`);
});