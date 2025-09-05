const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt')
const pool = require('../db.js');

// Basic route
router.get('/', (req, res) => {
    res.render('login', { title: 'My signup Page' });
});

router.post('/', async (req, res) => {
    console.log("Submmitted");
    const {username, password} = req.body;
    
    const result = await pool.query(
        'SELECT password_hash FROM users WHERE name = $1',
        [username]
    );

    if (result.rows.length === 0) {
        console.log("User not found")
        return
    }

    const pass_hash = result.rows[0].password_hash;

        

    const isvalid = await bcrypt.compare(password, pass_hash);
    if(isvalid){
        console.log("logged in");
    }else{
        console.log("password incorrect");
    }
    
})

module.exports = router;
