const pool = require('../config/db');

async function findByUsername(username) {
  const [rows] = await pool.execute(
    'SELECT * FROM users WHERE username = ? LIMIT 1',
    [username]
  );

  return rows[0] || null;
}

async function findById(id) {
  const [rows] = await pool.execute(
    'SELECT id, name, username, email, role, is_active, created_at, updated_at FROM users WHERE id = ? LIMIT 1',
    [id]
  );

  return rows[0] || null;
}

async function listUsers() {
  const [rows] = await pool.execute(
    'SELECT id, name, username, email, role, is_active, created_at, updated_at FROM users ORDER BY id DESC'
  );

  return rows;
}

async function createUser({ name, username, email, password, role, is_active }) {
  const [result] = await pool.execute(
    `INSERT INTO users (name, username, email, password, role, is_active)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, username, email || null, password, role, is_active ? 1 : 0]
  );

  return findById(result.insertId);
}

module.exports = {
  findByUsername,
  findById,
  listUsers,
  createUser,
};