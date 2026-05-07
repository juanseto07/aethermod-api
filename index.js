const express = require('express');
const mysql   = require('mysql2');
const cors    = require('cors');

const app  = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host:     process.env.DB_HOST,
    user:     process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port:     3306
});

app.get('/api/rankings', (req, res) => {
    db.query(
        'SELECT nombre, elo, rango, victorias, derrotas, partidas FROM jugadores ORDER BY elo DESC LIMIT 100',
        (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows);
        }
    );
});

app.get('/api/jugador/:nombre', (req, res) => {
    db.query(
        'SELECT nombre, elo, rango, victorias, derrotas, partidas FROM jugadores WHERE nombre = ?',
        [req.params.nombre],
        (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            if (rows.length === 0) return res.status(404).json({ error: 'Jugador no encontrado' });
            res.json(rows[0]);
        }
    );
});

app.get('/api/stats', (req, res) => {
    db.query(
        'SELECT COUNT(*) as jugadores, SUM(partidas) as partidas FROM jugadores',
        (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(rows[0]);
        }
    );
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`AetherMod API corriendo en puerto ${PORT}`));