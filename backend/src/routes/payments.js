const express = require('express');
const router = express.Router();

router.post('/initiate', (req, res) => {
  res.json({ success: true, message: 'Paiement initié' });
});

router.post('/callback', (req, res) => {
  res.json({ success: true, message: 'Callback reçu' });
});

router.get('/status/:transaction_id', (req, res) => {
  res.json({ success: true, status: 'pending' });
});

router.get('/history', (req, res) => {
  res.json({ success: true, payments: [] });
});

router.get('/stats', (req, res) => {
  res.json({ success: true, stats: { total: 0, amount: 0 } });
});

module.exports = router;
