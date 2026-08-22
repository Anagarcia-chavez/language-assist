const express = require('express');
const router = express.Router();
const hsk1 = require('../data/mandarin/hsk1.json');

router.get('/mandarin/hsk1', (req, res) => {
  res.json(hsk1);
});

module.exports = router;