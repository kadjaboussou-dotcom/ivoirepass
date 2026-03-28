const { pool } = require('../config/database');

class Company {
  static async findAll() {
    return [];
  }

  static async findById(id) {
    return null;
  }

  static async create(data) {
    return { id: 1, ...data };
  }
}

module.exports = Company;
