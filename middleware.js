const express = require("express");

const app = express();

app.use((req, res, next) => {
  const time = Date.now();
  req.startTime = time;
  next();
});

// 局部中间件
const mw1 = (req, res, next) => {
  console.log("中间件01");
  next();
};

const mw2 = (req, res, next) => {
  console.log("中间件02");
  next();
};


app.get(`/api/user`, mw1, (req, res) => {
  throw new Error("未知错误222");
  // res.send({ name: "小张22222", time: req.startTime });
});

app.post("/api/user/:id", [mw1, mw2], (req, res) => {
  console.log(req.params);
  res.send(req.params);
});

// 错误中间件，放在路由后面
app.use((err, req, res, next) => {
  res.send(err.message);
});

app.listen(80, () => {
  console.log("express server running at http://127.0.0.1");
});
