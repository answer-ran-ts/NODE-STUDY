const http = require("http");

const server = http.createServer();

server.on("request", function (req, res) {
  let str = "请求了！！！！！！";
  //处理乱码
  res.setHeader("Content-Type", "text/html;charset=utf-8");
  const url = req.url;
  if (url === "/") {
    str = "发的发的哈哈";
  } else if (url === "/about") {
    str = "about";
  }
  res.end(str);
});

server.listen(8080, function () {
  console.log("server running at http://127.0.0.1:8080");
});
