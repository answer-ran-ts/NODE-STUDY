// 路径处理
const path = require("path");
const pathStr = path.join(__dirname, "/files/example.txt");
console.log(pathStr);

// 获取路径最后一部分，通常是为了获取文件名
const endStr = path.basename(pathStr);
console.log(endStr);

// 获取文件扩展名
const ext = path.extname(endStr);
console.log(ext);
