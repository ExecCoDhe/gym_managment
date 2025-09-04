var express = require('express');
var router = express.Router();
const pool = require('../db.js');

/* GET users listing. */
router.get('/', async function(req, res, next) {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.json(result.rows);
  } catch (err) {
    console.error('DB query error:', err);
    res.status(500).send('Database error');
  }
});

module.exports = router;
