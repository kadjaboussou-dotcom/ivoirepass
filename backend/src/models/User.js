const { pool } = require('../config/database');
const bcrypt = require('bcrypt');

class User {
  static async create(userData) {
    const { phone, email, password, name, role } = userData;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const query = `
      INSERT INTO users (phone, email, password, name, role, loyalty_points)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, phone, email, name, role, loyalty_points, created_at
    `;
    const values = [phone, email, hashedPassword, name, role || 'client', 0];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findByPhone(phone) {
    const query = 'SELECT * FROM users WHERE phone = $1';
    const result = await pool.query(query, [phone]);
    return result.rows[0];
  }

  static async findById(id) {
    const query = 'SELECT id, phone, email, name, role, loyalty_points, created_at FROM users WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = User;
