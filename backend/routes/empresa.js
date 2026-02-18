const express = require('express');
const router = express.Router();
const pool = require('../db');

// Funcion auxiliar para generar turnos (citas)
function generarTurnos(intervaloInput) {
    const turnos = [];
    const intervalo = parseInt(intervaloInput) || 30;
    let inicio = 9 * 60;
    const fin = 20 * 60;
    while (inicio < fin) {
        const h = Math.floor(inicio / 60).toString().padStart(2, '0');
        const m = (inicio % 60).toString().padStart(2, '0');
        turnos.push(`${h}:${m}`);
        inicio += intervalo;
    }
    return turnos;
}

// GET /api/empresa (La ruta raiz aqui es relativa a lo definido en server.js)
router.get('/', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query("SELECT * FROM empresa");
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.post('/', async (req, res) => {
    const { nombre, descripcion, cif, web, direccion, telefono, email, usuario_id, categoria_id, tiempo_cita } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const result = await conn.query(
            "INSERT INTO empresa (nombre, descripcion, cif, web, direccion, telefono, email, usuario_id, categoria_id, tiempo_cita) VALUES (?,?,?,?,?)",
            [nombre, descripcion, cif, web, direccion, telefono, email, usuario_id, categoria_id, tiempo_cita]
        );
        res.status(201).json({ id: result.insertId.toString(), message: "Empresa creada." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, cif, web, direccion, telefono, email, usuario_id, categoria_id, tiempo_cita } = req.body;
    let conn;
    try {
        conn = await pool.getConnection();
        const result = await conn.query(
            "UPDATE empresa SET nombre=?, descripcion=?, cif=?, web=?, direccion=?, telefono=?, email=?, usuario_id=?, categoria_id=?, tiempo_cita=? WHERE id=?",
            [nombre, descripcion, cif, web, direccion, telefono, email, usuario_id, categoria_id, tiempo_cita, id]
        );
        res.json({ message: "Actualizado." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

router.delete('/:id', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query("DELETE FROM empresa WHERE id=?", [req.params.id]);
        res.json({ message: "Eliminado." });
    } catch (err) { res.status(500).json({ error: err.message }); } finally { if (conn) conn.release(); }
});

// Citas disponibles en base a la empresa.
router.get('/:id/turnos', async (req, res) => {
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

module.exports = router;