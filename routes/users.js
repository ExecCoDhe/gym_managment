var express = require('express');
var router = express.Router();
const pool = require('../db.js');
const { name } = require('ejs');
const apiKey = 'jZejzMMNlShdUcZBmspvFQ==uwO9CU5BGjN7id93'

async function fetchExercises(muscle) {
  const url = `https://api.api-ninjas.com/v1/exercises?muscle=${muscle}`
  const response = await fetch(url, {
    method: 'GET',
    mode: 'cors',
    headers: { 'X-API-Key': apiKey }
  });
  const data = await response.json();

  const names = data.map(exercise => exercise.name);
  console.log(names);

  return names;
}

const a = fetchExercises('biceps');

/* GET users listing. */
router.get('/', async function(req, res, next) {
  try {
    res.render('userss', { title: 'My Home Page' });

    // const result = await pool.query('SELECT * FROM users');
    // res.json(result.rows);
  } catch (err) {
    console.error('DB query error:', err);
    res.status(500).send('Database error');
  }
});


module.exports = router;
