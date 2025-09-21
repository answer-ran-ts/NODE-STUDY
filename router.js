const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const secretKey = "dsadhdkdjakkdaskdja No! ^_^";

// 登录接口
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username !== "admin" || password !== "123456") {
    return res.send({ status: 1, msg: "登录失败", data: false });
  }

  const tokenstr = jwt.sign({ username }, secretKey, { expiresIn: "30s" });
  res.send({ status: 0, msg: "登录成功", data: tokenstr });
});

// 受保护接口，使用 req.auth 获取用户信息
router.get("/getInfo", (req, res) => {
  if (!req.auth) {
    return res.status(401).send({ status: 1, msg: "无效的token" });
  }
  res.send({
    status: 0,
    data: { username: req.auth.username }, // 只返回简单对象
  });
});

// 其他接口...
router.post("/setInfo", (req, res) => {
  const body = req.body;
  res.send({
    status: 0,
    data: body,
  });
});

router.get("/jsonp", (req, res) => {
  const functionName = req.query.callback;
  const data = {
    name: "小王",
  };
  const str = `${functionName}(${JSON.stringify(data)})`;
  res.send(str);
});

module.exports = router;