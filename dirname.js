const fs = require("fs");

console.log(__dirname);

fs.readFile(__dirname + "/files/example.txt", "utf8", function (err, dataStr) {
  if (err) {
    return console.log("读取文件失败" + err.message);
  }
  console.log("读取成功： ", dataStr);
});

fs.writeFile(
  __dirname + "/files/example.txt",
  "哈哈哈哈哈哈哈",
  function (err, dataStr) {
    if (err) {
      return console.log("写入文件失败" + err.message);
    }
    console.log("写入文件成功： ", dataStr);
  }
);
