const mariadb = require('mariadb');

// Configuración del Pool
const pool = mariadb.createPool({
    host: process.env.DB_HOST || 'db',
    user: process.env.DB_USER || 'usuario_js',
    password: process.env.DB_PASSWORD || 'password_js',
    database: process.env.DB_NAME || 'mi_base_de_datos',
    connectionLimit: 10
});

module.exports = pool;