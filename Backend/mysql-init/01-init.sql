-- MySQL initialization script for Strapi Portfolio Backend
-- This file is automatically executed by Docker during container startup

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS strapi_portfolio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE strapi_portfolio;

-- Strapi will create tables automatically on first run
-- This script just ensures the database exists with proper character encoding

-- Optional: Create any custom initialization here
-- For example, you could create indexes or initial data

-- Grant privileges
CREATE USER IF NOT EXISTS 'portfolio_user'@'%' IDENTIFIED BY 'portfolio_password';
GRANT ALL PRIVILEGES ON portfolio_db.* TO 'portfolio_user'@'%';
FLUSH PRIVILEGES;
