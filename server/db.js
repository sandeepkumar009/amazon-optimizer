const mysql = require('mysql2');
require('dotenv').config();

// Create a connection pool (better for handling multiple requests)
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Convert pool to promise-based for easier async/await usage
const promisePool = pool.promise();

console.log("Database pool created...");

module.exports = promisePool;
