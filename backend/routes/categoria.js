const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query('SELECT * FROM categoria ORDER BY nombre ASC');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.post('/', async (req, res) => {
    const { nombre } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const check = await conn.query("SELECT id FROM categoria WHERE nombre = ?", [nombre]);
        if (check.length > 0) return res.status(400).json({ error: "Categoria ya creada." });

        await conn.query('INSERT INTO categoria (nombre) VALUES (?)', [nombre]);
        res.status(201).json({ message: "Categoria creada." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.put('/:id', async (req, res) => {
    const { nombre } = req.body;
    const { id } = req.params;
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query('UPDATE categoria SET nombre = ? WHERE id = ?', [nombre, id]);
        res.status(201).json({ message: "Categoria actualizada." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query('DELETE FROM categoria WHERE id = ?', [id]);
        res.json({ message: "Categoria eliminada." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

module.exports = router;