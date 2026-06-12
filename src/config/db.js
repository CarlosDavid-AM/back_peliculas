const mysql = require('mysql2/promise.js')
require('dotenv').config()

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    "timezone": "-05:00"
});

(async () => {
    try {
        const conexion = await pool.getConnection();
        console.log(`conexion al server y MySQL correcto`);
        conexion.release()
    } catch (error) {
        console.error(`Error en la conexion de con MySQL: ${error.message}`);
    }
})();

module.exports = pool;