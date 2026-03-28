const express = require('express');
const router = express.Router();

router.post('/register', (req, res) => {
  res.json({ success: true, message: 'Inscription' });
});

router.post('/login', (req, res) => {
  res.json({ success: true, message: 'Connexion' });
});

router.get('/profile', (req, res) => {
  res.json({ success: true, user: null });
});

module.exports = router;
