const puppeteer = require('puppeteer');

const scrapeAmazonProduct = async (asin) => {
    console.log(`Starting scrape for ASIN: ${asin}`);

    // Launch browser
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    // Set a real user agent to avoid detection
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');

    try {
        await page.goto(`https://www.amazon.com/dp/${asin}`, { waitUntil: 'domcontentloaded', timeout: 60000 });

        // Scrape Title
        const title = await page.$eval('#productTitle', el => el.innerText.trim()).catch(() => "Title not found");

        // Scrape Description (Amazon uses different IDs for description sometimes)
        let description = await page.$eval('#productDescription', el => el.innerText.trim()).catch(() => null);
        if (!description) {
            // Fallback for some layouts
            description = await page.$eval('#feature-bullets', el => el.innerText.trim()).catch(() => "Description not found");
        }

        // Scrape Bullet Points
        const bullets = await page.$$eval('#feature-bullets li span', elements =>
            elements.map(el => el.innerText.trim()).filter(text => text.length > 0)
        ).catch(() => []);

        await browser.close();

        if (title === "Title not found") {
            throw new Error("Product not found or Amazon blocked the request.");
        }

        return {
            title,
            description,
            bullets
        };

    } catch (error) {
        await browser.close();
        console.error("Scraping failed:", error.message);
        throw new Error("Failed to fetch product data. Amazon might be blocking requests.");
    }
};

module.exports = { scrapeAmazonProduct };
