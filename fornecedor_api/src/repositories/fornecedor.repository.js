import db from '../config/database.js';

export async function getAll() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM fornecedor', [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

export async function createFornecedor(data) {
  const { cnpj, nome, email } = data;
  return new Promise((resolve, reject) => {
    const sql = 'INSERT INTO fornecedor (cnpj, nome, email) VALUES (?, ?, ?)';
    db.run(sql, [cnpj, nome, email], function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, cnpj, nome, email });
    });
  });
}

export async function getById(id) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM fornecedor WHERE id = ?', [id], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

export async function update(id, data) {
  const { cnpj, nome, email } = data;
  return new Promise((resolve, reject) => {
    const sql = 'UPDATE fornecedor SET cnpj = ?, nome = ?, email = ? WHERE id = ?';
    db.run(sql, [cnpj, nome, email, id], function (err) {
      if (err) reject(err);
      else resolve({ changes: this.changes });
    });
  });
}

export async function remove(id) {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM fornecedor WHERE id = ?', [id], function (err) {
      if (err) reject(err);
      else resolve({ changes: this.changes });
    });
  });
}
