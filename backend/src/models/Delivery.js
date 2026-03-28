const { pool } = require('../config/database');

class Delivery {
  static async create(data) {
    return { id: 1, ...data };
  }

  static async findByUser(userId) {
    return [];
  }

  static async findByTrackingCode(code) {
    return null;
  }
}

module.exports = Delivery;
