const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query('SELECT * FROM rol ORDER BY nombre ASC');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.post('/', async (req, res) => {
    const { nombre, tipo } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const check = await conn.query("SELECT id FROM rol WHERE nombre = ?", [nombre]);
        if (check.length > 0) return res.status(400).json({ error: "rol ya creada." });

        await conn.query('INSERT INTO rol (nombre, tipo) VALUES (?, ?)', [nombre, tipo]);
        res.status(201).json({ message: "Rol Creado." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.put('/:id', async (req, res) => {
    const { nombre, tipo } = req.body;
    const { id } = req.params;
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query('UPDATE rol SET nombre = ?, tipo = ? WHERE id = ?', [nombre, tipo, id]);
        res.status(201).json({ message: "Rol Actualizado." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query('DELETE FROM rol WHERE id = ?', [id]);
        res.json({ message: "Rol Eliminado." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

module.exports = router;