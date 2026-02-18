// server.js
const express = require('express');
const cors = require('cors');
const pool = require('./db');
const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api', require('./routes/auth'));
app.use('/api/empresa', require('./routes/empresa'));
app.use('/api/usuario', require('./routes/usuario'));
app.use('/api/cita', require('./routes/cita'));
app.use('/api/categoria', require('./routes/categoria'));
app.use('/api/rol', require('./routes/rol'));

// Función de conexión inicial, puede ser borrada, solo como debug/info.
async function connectToDb() {
    try {
        const conn = await pool.getConnection();
        console.log("⚡ Base de Datos conectada.");
        conn.release();
    } catch (err) {
        console.error("⏳ [Alerta]: Error DB...", err.message);
    }
}

app.listen(PORT, async () => {
    console.log(`Levantando el backend en puerto: ${PORT}`);
    await connectToDb();
});