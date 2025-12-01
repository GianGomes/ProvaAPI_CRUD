import sqlite3 from "sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const databasePath = path.join(__dirname, "..", "database.db");

const db = new sqlite3.Database(databasePath, (err) => {
  if (err) {
    console.error("Erro ao conectar ao banco SQLite:", err.message);
    return;
  }
  console.log("Banco SQLite conectado com sucesso.");
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS fornecedor (
      id INTEGER PRIMARY KEY AUTOINCREMENT UNIQUE NOT NULL,
      cnpj VARCHAR NOT NULL UNIQUE,
      nome VARCHAR NOT NULL,
      email VARCHAR NOT NULL UNIQUE
    );
  `);
  console.log("Tabela 'fornecedor' verificada/criada.");
});

export default db;
