const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt')
const pool = require('../db.js');

// Basic route
router.get('/', (req, res) => {
    res.render('signup', { title: 'My signup Page' });
});

router.post('/', async (req, res) => {
    console.log("Submmitted");
    const {email, username, password} = req.body;
    console.log(
        email,
        username,
        password
    )
    const hash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (id, name, email, password_hash, created_at) VALUES (3, $1, $2, $3, NOW()) RETURNING *',
      [username, email, hash]
    );
    res.json(result.rows);
})

module.exports = router;
