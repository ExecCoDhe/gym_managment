// routes/index.js
const express = require('express');
const router = express.Router();

router.get('/', function (req, res) {
    console.log("Render Working");
    res.render('home', { title: 'My Home Page' });
});

module.exports = router;

