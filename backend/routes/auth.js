const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcrypt');

router.post('/register', async (req, res) => {
    const { nombre, email, telefono, password } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await conn.query(
            "INSERT INTO usuario (nombre, email, telefono, password, rol) VALUES (?,?,?,?,?)",
            [nombre, email, telefono, hashedPassword, 'cliente']
        );
        res.status(201).json({ id: result.insertId.toString(), message: "¡Bienvenido!" });
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: "Email registrado." });
        res.status(500).json({ error: err.message });
    } finally { if (conn) conn.release(); }
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query("SELECT u.*, r.tipo FROM usuario u INNER JOIN rol r ON u.rol_id = r.id WHERE email = ?", [email]);
        if (rows.length > 0) {
            const user = rows[0];
            console.log({user_rows: user});
            const match = await bcrypt.compare(password, user.password);
            if (match) res.json({ id: user.id, nombre: user.nombre, email: user.email, rol: user.tipo, rol_id: user.rol_id });
            else res.status(401).json({ error: "Contraseña incorrecta." });
        } else {
            res.status(401).json({ error: "Usuario no encontrado." });
        }
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

module.exports = router;