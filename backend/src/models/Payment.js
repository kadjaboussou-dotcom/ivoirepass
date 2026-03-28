const { pool } = require('../config/database');

class Payment {
  static async create(data) {
    return { id: 1, ...data };
  }

  static async findByUser(userId) {
    return [];
  }

  static async updateStatus(id, status) {
    return { id, status };
  }
}

module.exports = Payment;
