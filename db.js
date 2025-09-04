const { Pool } = require('pg');

const pool = new Pool({
  user: 'read_only_user',
  host: 'localhost',
  database: 'gym_project',
  password: 'your_secure_password',
  port: 5432,
});
  
module.exports = pool;
