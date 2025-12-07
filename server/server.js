const express = require('express');
const cors = require('cors');
const db = require('./db');
const { scrapeAmazonProduct } = require('./scraper');
const { optimizeListing } = require('./gemini');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ROUTE: Optimize Product
app.post('/api/optimize', async (req, res) => {
    const { asin } = req.body;

    if (!asin) {
        return res.status(400).json({ error: "ASIN is required" });
    }

    try {
        // Scrape Data
        const productData = await scrapeAmazonProduct(asin);

        // AI Optimization
        const optimizedData = await optimizeListing(productData);

        // Save to Database
        const query = `
            INSERT INTO optimization_history 
            (asin, original_title, original_bullets, original_description, optimized_title, optimized_bullets, optimized_description, keywords)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            asin,
            productData.title,
            JSON.stringify(productData.bullets),
            productData.description,
            optimizedData.optimizedTitle,
            JSON.stringify(optimizedData.optimizedBullets),
            optimizedData.optimizedDescription,
            JSON.stringify(optimizedData.keywords)
        ];

        await db.execute(query, values);

        // Send response to frontend
        res.json({
            original: productData,
            optimized: optimizedData
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ROUTE: Get History
app.get('/api/history', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM optimization_history ORDER BY created_at DESC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch history" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
