const express = require('express');
const router = express.Router();

router.get('/search', (req, res) => {
  res.json({ success: true, trips: [] });
});

router.get('/:id', (req, res) => {
  res.json({ success: true, trip: null });
});

router.post('/:id/book', (req, res) => {
  res.json({ success: true, message: 'Réservé' });
});

module.exports = router;
