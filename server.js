const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "auth_db",
});

db.connect((err) => {
  if (err) throw err;
  console.log("Connection successful");
});

app.get("/", (req, res) => {
  res.send(`
        <form method="POST" action="/login">
            <input type="text" name="username" placeholder="اسم المستخدم" required><br>
            <input type="password" name="password" placeholder="كلمة المرور" required><br>
            <button type="submit">Enter</button>
        </form>
    `);
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const sql = "SELECT * FROM users WHERE username = ? AND password = ?";

  db.query(sql, [username, password], (err, results) => {
    if (err) throw err;
    if (results.length > 0) {
      res.send(`أهلاً بك يا ${username}! تم تسجيل الدخول بنجاح.`);
    } else {
      res.send("Connection failed");
    }
  });
});

app.listen(3000, () => {
  console.log("الخادم يعمل على http://localhost:3000");
});
