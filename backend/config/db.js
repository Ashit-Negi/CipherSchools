const { Pool } = require("pg");
require("dotenv").config();

const table = new Pool({
  user: "postgres",
  host: "localhost",
  database: "cipher_sql",
  password: "postgres",
  port: 5432,
});

module.exports = table;
