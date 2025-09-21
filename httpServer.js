const express = require("express");

const app = express();

app.get(`/api/user`, (req, res) => {
  res.send({ name: "小张22222" });
});

app.post("/api/user/:id", (req, res) => {
  console.log(req.params);
  res.send(req.params);
});

app.listen(80, () => {
  console.log("express server running at http://127.0.0.1");
});
