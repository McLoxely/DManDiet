import express from 'express';
import bodyParser from 'body-parser';
import pkg from 'pg';
const { Pool } = pkg;

const app = express();
const PORT = 8080;

app.use(bodyParser.json());
app.use(express.static('public'));

// Postgres connection
const pool = new Pool({
    user: 'rovelynansag',
    host: 'localhost',
    database: 'DMan',
    password: 'Ohtani123',
    port: 5432
});

// Get all foods
app.get('/api/foods', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM foods ORDER BY name ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
