# Amazon Listing Optimizer (Intern Assignment)

This is a full-stack web application that allows users to input an Amazon ASIN, fetches the product details via scraping, and uses **Google Gemini 2.5 Flash** to optimize the listing for better SEO and sales conversion.

# Tech Stack
- **Frontend**: React, Tailwind CSS, Vite
- **Backend**: Node.js, Express
- **Database**: MySQL
- **AI Model**: Google Gemini 2.5 Flash (via Google Generative AI SDK)
- **Scraping**: Puppeteer

# Features
- **ASIN Scraper**: Fetches real-time Title, Bullets, and Description from Amazon using a headless browser (Puppeteer) to handle dynamic content.
- **AI Optimization**: Generates improved titles, persuasive descriptions, and SEO keywords using the fast and efficient Gemini 2.5 Flash model.
- **Side-by-Side Comparison**: A split-view UI to easily compare original vs. optimized content.
- **History Tracking**: Persists all optimization requests in a MySQL database to track improvements over time.

# Setup Instructions

## Prerequisites
- Node.js installed
- MySQL installed and running
- A Google Gemini API Key (Free tier available)

## 1. Database Setup

1. Open your MySQL client (Workbench/CLI).
2. Create the database:
    ```
    CREATE DATABASE amazon_optimizer;
    ```
3. Run the SQL script found in `database_setup.sql` to create the `optimization_history` table.

## 2. Backend Setup

1. Navigate to the server folder: `cd server`
2. Install dependencies: `npm install`
3. Create a `.env` file in the root of `server/` and add:
    ```
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=your_mysql_password
    DB_NAME=amazon_optimizer
    GEMINI_API_KEY=your_gemini_key
    PORT=5000
    ```
4. Start the server: `node index.js`

## 3. Frontend Setup

1. Navigate to the client folder: `cd client`
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

# AI Prompt Engineering & Model Selection

## Why Gemini 2.5 Flash?

I chose **Gemini 2.5 Flash** for this assignment because:

1. **Speed**: It provides near-instant responses, ensuring a smooth user experience in the UI.
2. **Rate Limits**: The Flash tier has significantly higher RPM (Requests Per Minute) limits compared to Pro models, preventing "Too Many Requests" errors during testing and evaluation.
3. **Task Suitability**: The task (summarization and rewriting) does not require complex reasoning, making the lightweight Flash model the most efficient choice.

## The Prompt Strategy

I designed the prompt to strictly return **JSON**. This was a crucial design decision because:
1. **Structured Data**: It allows the frontend to programmatically map specific data points (Title, Bullets, Keywords) to the UI components without parsing regex.
2. **No "Fluff"**: It prevents the AI from adding conversational filler ("Here is your result..."), ensuring only raw data is returned.

## The Prompt Used:

"You are an Amazon SEO expert... Output strictly in JSON format..."

# Challenges & Assumptions

- **Scraping**: Amazon has strict anti-bot measures. I used Puppeteer with a real User-Agent header to mimic a real browser.

- **Data Consistency**: Some Amazon products lack descriptions or bullets. The backend logic includes fallbacks to handle these null values gracefully without crashing the app.
