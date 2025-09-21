const express = require("express");

const app = express();

// JSON格式
app.use(express.json())

// 解析表单格式中间件
app.use(express.urlencoded())

app.post("/api/books", (req, res) => {
  console.log(req.body, "books"); /* 不配置表单解析中间件，获取的值是undefined */
  res.send('books')
});

// 表单格式
app.post("/api/createBook", (req, res) => {
  console.log(req.body, "createBooks"); /* 不配置表单解析中间件，获取的值是undefined */
  res.send('createBooks')
});


app.listen(80, () => {
  console.log("express server running at http://127.0.0.1");
});
