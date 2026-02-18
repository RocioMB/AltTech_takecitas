const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/api/empresa/:id/turnos', async (req, res) => {
    const { id } = req.params;
    const { fecha } = req.query;
    if (!fecha) return res.status(400).json({ error: "Falta fecha." });

    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query("SELECT tiempo_cita FROM empresa WHERE id = ?", [id]);
        if (rows.length === 0) return res.status(404).json({ error: "Empresa no encontrada." });

        const todosLosTurnos = generarTurnos(rows[0].tiempo_cita);
        const ocupadas = await conn.query(
            "SELECT DATE_FORMAT(fecha_hora, '%H:%i') as hora FROM cita WHERE empresa_id = ? AND DATE(fecha_hora) = ? AND estado = 'confirmada'",
            [id, fecha]
        );
        const listaHorasOcupadas = ocupadas.map(c => c.hora);
        const resultado = todosLosTurnos.map(slot => ({
            hora: slot,
            disponible: !listaHorasOcupadas.includes(slot)
        }));
        res.json(resultado);
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.post('/', async (req, res) => {
    const { empresa_id, usuario_id, fecha_hora } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const check = await conn.query(
            "SELECT id FROM cita WHERE empresa_id = ? AND fecha_hora = ? AND estado = 'confirmada'",
            [empresa_id, fecha_hora]
        );
        if (check.length > 0) return res.status(400).json({ error: "Slot ocupado." });

        await conn.query(
            "INSERT INTO cita (empresa_id, usuario_id, fecha_hora) VALUES (?, ?, ?)",
            [empresa_id, usuario_id, fecha_hora]
        );
        res.status(201).json({ message: "Cita confirmada." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.get('/', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query(`
            SELECT c.id, c.fecha_hora, n.nombre, u.nombre as usuario, u.email
            FROM cita c
            JOIN empresa n ON c.empresa_id = n.id
            JOIN usuario u ON c.usuario_id = u.id
            ORDER BY c.fecha_hora ASC
        `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.get('/usuario/:id', async (req, res) => {
    const userId = req.params.id;
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query(`
            SELECT c.id, c.fecha_hora, n.nombre
            FROM cita c
            JOIN empresa n ON c.empresa_id = n.id
            WHERE c.usuario_id = ?
            ORDER BY c.fecha_hora ASC
        `, [userId]);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.delete('/:id', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query("DELETE FROM cita WHERE id = ?", [req.params.id]);
        res.json({ message: "Cita cancelada." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

module.exports = router;