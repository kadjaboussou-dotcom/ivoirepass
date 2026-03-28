const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, deliveries: [] });
});

router.get('/track/:code', (req, res) => {
  res.json({ success: true, delivery: null });
});

module.exports = router;
