const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcrypt');

router.get('/', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query("SELECT id, nombre, email, telefono, rol_id FROM usuario");
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.post('/', async (req, res) => {
    const { nombre, email, telefono, password, rol_id } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const hashedPassword = await bcrypt.hash(password || '1234', 10);
        const result = await conn.query(
            "INSERT INTO usuario (nombre, email, telefono, password, rol_id) VALUES (?,?,?,?,?)",
            [nombre, email, telefono, hashedPassword, rol_id || 2]
        );
        res.status(201).json({ id: result.insertId.toString(), message: "Usuario creado." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, email, telefono, rol_id, password } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        if (password && password.trim() !== '') {
             // Si el admin envía una contraseña nueva, la encriptamos y actualizamos
             const hashedPassword = await bcrypt.hash(password, 10);
             await conn.query("UPDATE usuario SET nombre=?, email=?, telefono=?, rol_id=?, password=? WHERE id=?", [nombre, email, telefono, rol_id, hashedPassword, id]);
        } else {
             // Si no, mantenemos la antigua
             await conn.query("UPDATE usuario SET nombre=?, email=?, telefono=?, rol_id=? WHERE id=?", [nombre, email, telefono, rol_id, id]);
        }
        res.json({ message: "Usuario actualizado." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.delete('/:id', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query("DELETE FROM usuario WHERE id=?", [req.params.id]);
        res.json({ message: "Usuario eliminado." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});


module.exports = router;