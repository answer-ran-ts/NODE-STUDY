const express = require("express");
const cors = require("cors");
const { expressjwt: expressJWT } = require("express-jwt");
const secretKey = "dsadhdkdjakkdaskdja No! ^_^";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://127.0.0.1:5500",
    credentials: true,
  })
);

// JWT 验证中间件，除 /api/login 之外的请求都需要验证
app.use(
  expressJWT({ secret: secretKey, algorithms: ["HS256"] }).unless({
    path: ["/api/login"],
  })
);

const router = require("./router");
app.use("/api", router);

// 错误处理中间件（推荐开启）
app.use((err, req, res, next) => {
  if (err.name === "UnauthorizedError") {
    return res.status(401).send({
      status: "401",
      message: "无效的token",
    });
  }
  res.status(500).send({
    status: 500,
    message: "未知错误",
  });
});

app.listen(80, () => {
  console.log("express server running at http://127.0.0.1");
});