const express = require("express");
const app = express()
const urlencodeMw = require("./customMiddlewareModule");
// 解析表单格式中间件
app.use(urlencodeMw);

// 表单格式
app.post("/api/createBook", (req, res) => {
  res.send(req.body);
});

app.listen(80, () => {
  console.log("express server running at http://127.0.0.1");
});
