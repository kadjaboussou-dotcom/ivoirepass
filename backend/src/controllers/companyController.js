const Company = require('../models/Company');

class CompanyController {
  static async getAll(req, res) {
    const companies = await Company.findAll();
    res.json({ success: true, companies });
  }

  static async getById(req, res) {
    const company = await Company.findById(req.params.id);
    res.json({ success: true, company });
  }

  static async create(req, res) {
    const company = await Company.create(req.body);
    res.status(201).json({ success: true, company });
  }
}

module.exports = CompanyController;
