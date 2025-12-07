const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const optimizeListing = async (productData) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `
        You are an Amazon SEO expert. Optimize the following product listing.
        
        Original Data:
        Title: ${productData.title}
        Bullets: ${JSON.stringify(productData.bullets)}
        Description: ${productData.description}

        Requirements:
        1. Improved Title: Keyword-rich, readable, under 200 characters.
        2. Rewritten Bullets: 5 clear, benefit-driven bullet points.
        3. Enhanced Description: Persuasive, sales-oriented, compliant (no false claims).
        4. Keywords: 5 high-ranking SEO keywords for backend search terms.

        Output strictly in JSON format like this:
        {
            "optimizedTitle": "string",
            "optimizedBullets": ["string", "string"],
            "optimizedDescription": "string",
            "keywords": ["string", "string"]
        }
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up markdown formatting if Gemini adds it (e.g. ```json ... ```)
        const cleanText = text.replace(/```json|```/g, '').trim();

        return JSON.parse(cleanText);

    } catch (error) {
        console.error("AI Optimization failed:", error);
        throw new Error("Failed to generate AI optimization.");
    }
};

module.exports = { optimizeListing };
