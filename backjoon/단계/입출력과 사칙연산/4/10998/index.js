const fs = require('fs');
// 제출 시 /dev/stdin 변경
const input = fs.readFileSync('./input.txt').toString().split(' ');
const a = parseInt(input[0]);
const b = parseInt(input[1]);
console.log(a * b);