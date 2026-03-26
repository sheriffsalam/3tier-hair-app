const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors()); // Critical: Allows the browser to talk to the API
app.use(express.json());

// Database Connection Configuration
const pool = new Pool({
    user: 'user',
    host: 'db',      // Points to the service name in docker-compose
    database: 'hairdb',
    password: 'pass',
    port: 5432,
});

// API Route to fetch products
app.get('/api/products', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM products ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        console.error('Database Error:', err.message);
        res.status(500).json({ error: 'Failed to connect to Database' });
    }
});

// Start the server on 0.0.0.0 to allow Docker access
const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend API is live on port ${PORT}`);
});