const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

class AuthController {
  static async register(req, res) {
    try {
      const { phone, email, password, name } = req.body;

      const existingUser = await User.findByPhone(phone);
      if (existingUser) {
        return res.status(400).json({ error: 'Ce numéro est déjà enregistré' });
      }

      const user = await User.create({ phone, email, password, name, role: 'client' });

      const token = jwt.sign(
        { id: user.id, phone: user.phone, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
      );

      res.status(201).json({ success: true, message: 'Inscription réussie', token, user });
    } catch (error) {
      console.error('Erreur inscription:', error);
      res.status(500).json({ error: 'Erreur lors de l\'inscription' });
    }
  }

  static async login(req, res) {
    try {
      const { phone, password } = req.body;

      const user = await User.findByPhone(phone);
      if (!user) {
        return res.status(401).json({ error: 'Numéro ou mot de passe incorrect' });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Numéro ou mot de passe incorrect' });
      }

      const token = jwt.sign(
        { id: user.id, phone: user.phone, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
      );

      delete user.password;

      res.json({ success: true, message: 'Connexion réussie', token, user });
    } catch (error) {
      console.error('Erreur connexion:', error);
      res.status(500).json({ error: 'Erreur lors de la connexion' });
    }
  }

  static async getProfile(req, res) {
    try {
      const user = await User.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ error: 'Utilisateur non trouvé' });
      }
      res.json({ success: true, user });
    } catch (error) {
      console.error('Erreur profil:', error);
      res.status(500).json({ error: 'Erreur lors de la récupération du profil' });
    }
  }
}

module.exports = AuthController;
