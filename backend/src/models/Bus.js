const { pool } = require('../config/database');

class Bus {
  static async findByCompany(companyId) {
    return [];
  }

  static async create(data) {
    return { id: 1, ...data };
  }
}

module.exports = Bus;
