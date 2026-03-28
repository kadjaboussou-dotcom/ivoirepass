const { pool } = require('../config/database');
const QRCode = require('qrcode');

class Booking {
  static async create(bookingData) {
    const { user_id, trip_id, seats, total_amount } = bookingData;
    const bookingCode = `IVP${Date.now()}${Math.floor(Math.random() * 10000)}`;
    
    const qrData = JSON.stringify({ bookingCode, userId: user_id, tripId: trip_id, seats });
    const qrCode = await QRCode.toDataURL(qrData);

    const query = `
      INSERT INTO bookings (booking_code, user_id, trip_id, seats, total_amount, qr_code, status)
      VALUES ($1, $2, $3, $4, $5, $6, 'confirmed')
      RETURNING *
    `;
    const values = [bookingCode, user_id, trip_id, seats, total_amount, qrCode];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async findByUser(userId) {
    const query = `
      SELECT b.*, t.departure_city, t.arrival_city, t.departure_time,
             c.name as company_name
      FROM bookings b
      JOIN trips t ON b.trip_id = t.id
      JOIN companies c ON t.company_id = c.id
      WHERE b.user_id = $1
      ORDER BY b.created_at DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows;
  }
}

module.exports = Booking;
