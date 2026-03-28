const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, companies: [] });
});

router.get('/:id', (req, res) => {
  res.json({ success: true, company: null });
});

module.exports = router;
