const mysql = require("mysql");

const db = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  password: "123456",
  database: "my_db_01",
});

const sqlStr = "INSERT INTO users (username, password, status) VALUES (?, ?, ?), (?, ?, ?)";
const values = ["user1", "pass1", 1, "user2", "pass2", 1];

db.query(sqlStr, values, (err, results) => {
  if (err) {
    console.log(err.message);
    return;
  }
  console.log("插入成功，受影响的行数:", results.affectedRows);
});