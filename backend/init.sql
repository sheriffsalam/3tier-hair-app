-- Create the products table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL
);

-- Seed the database with Premium Hair Products
INSERT INTO products (name, description, price) 
VALUES 
('Luxe Growth Oil', 'Infused with Biotin and Rosemary', 25.00),
('Shea Moisture Butter', 'Deep conditioning for natural hair', 18.50),
('Sulfate-Free Shampoo', 'Gentle cleansing for all hair types', 15.00),
('Silk Leave-In Conditioner', 'Detangles and adds shine', 12.00)
ON CONFLICT DO NOTHING;