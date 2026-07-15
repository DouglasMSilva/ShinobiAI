import mysql from 'mysql2/promise';

// Configurações da "piscina" de conexões com o banco de dados
const pool = mysql.createPool({
    host:'localhost',
    user: 'root',
    password: '',
    database: 'ai_system',
    port: 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export default pool;

