const express = require('express');
const app = express();
const PORT = 3000; // Running on a non-public local port

// Ensure all responses are JSON
app.use((req, res, next) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

// GET /
app.get('/', (req, res) => {
    res.status(200).json({
        "message": "API is running"
    });
});

// GET /health
app.get('/health', (req, res) => {
    res.status(200).json({
        "message": "healthy"
    });
});

// GET /me (REPLACE WITH YOUR DETAILS)
app.get('/me', (req, res) => {
    res.status(200).json({
        "name": "chima roland obiora",
        "email": "chima.roland.obiora@gmail.com",
        "github": "https://github.com/fortunate-panda"
    });
});

app.listen(PORT, '127.0.0.1', () => {
    console.log(`Server is running on http://127.0.0.1:${PORT}`);
});