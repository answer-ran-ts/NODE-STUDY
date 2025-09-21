// fs文件系统模块
const fs = require("fs");

// 读取文件
// fs.readFile()

// 写入内容
// fs.writeFile()

// 异步读取
fs.readFile('./files/input.txt', function (err, data) {
   if (err) {
       return console.error(err);
   }
   console.log("异步读取: " + data.toString());
});

// 同步读取
var data = fs.readFileSync('./files/input.txt');
console.log("同步读取: " + data.toString());

console.log("程序执行完毕。");

fs.writeFile('./files/example.txt', 'Hello, World!', (err) => {
    if (err) {
        console.error('Error writing file:', err);
        return;
    }
    console.log('File written successfully');
});


try {
    fs.writeFileSync('./files/example.txt', 'Hello, World!');
    console.log('File written successfully');
} catch (err) {
    console.error('Error writing file:', err);
}

