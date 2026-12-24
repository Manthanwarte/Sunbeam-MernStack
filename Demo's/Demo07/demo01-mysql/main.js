const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

async function Displayallusers() {
  let db;
  try {
    db = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      allowPublicKeyRetrieval: true,
    });

    const [rows, cols] = await db.execute('SELECT * FROM users');
    return { rows, cols };
  } catch (err) {
    console.error('Failed to fetch users:', err);
    throw err;
  } finally {
    if (db) await db.end();
  }
}

async function main() {
  console.log('main begins!');
  const { rows } = await Displayallusers();
  console.table(rows);
  console.log('main goodbye!');
}

main();