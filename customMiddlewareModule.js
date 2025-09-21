// 引入qs
const qs = require("querystring");

// 解析表单格式中间件
const urlencodeMw = (req, res, next) => {
  let str = "";
  req.on("data", (chunk) => {
    str += chunk;
  });

  req.on("end", () => {
    const body = qs.parse(str);
    req.body = body;
    next();
  });
};

module.exports = urlencodeMw
