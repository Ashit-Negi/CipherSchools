const table = require("./config/db");

async function testDB() {
  try {
    const result = await table.query("SELECT * FROM users");
    console.log(result.rows);
  } catch (error) {
    console.log(error);
  }
}

testDB();
