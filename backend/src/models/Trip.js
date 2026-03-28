const { pool } = require('../config/database');

class Trip {
  static async search(filters) {
    let query = `
      SELECT t.*, c.name as company_name, c.logo
      FROM trips t
      JOIN companies c ON t.company_id = c.id
      WHERE t.departure_city ILIKE $1
        AND t.arrival_city ILIKE $2
        AND DATE(t.departure_time) = $3
        AND t.available_seats > 0
        AND t.status = 'active'
      ORDER BY t.departure_time ASC
      LIMIT 50
    `;

    const values = [`%${filters.departure}%`, `%${filters.arrival}%`, filters.date];
    const result = await pool.query(query, values);
    return result.rows;
  }

  static async findById(id) {
    const query = `
      SELECT t.*, c.name as company_name, c.logo
      FROM trips t
      JOIN companies c ON t.company_id = c.id
      WHERE t.id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = Trip;
