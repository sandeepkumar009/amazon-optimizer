-- Run this in MySQL Workbench

CREATE DATABASE IF NOT EXISTS amazon_optimizer;

USE amazon_optimizer;

CREATE TABLE IF NOT EXISTS optimization_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    asin VARCHAR(20) NOT NULL,
    original_title TEXT,
    original_bullets JSON,
    original_description TEXT,
    optimized_title TEXT,
    optimized_bullets JSON,
    optimized_description TEXT,
    keywords JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
