const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: "localhost",
    user: "manthan",
    password: "Dadandmom",
    database: "course_management_db",
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool;
