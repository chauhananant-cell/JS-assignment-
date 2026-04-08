let Y = Number(prompt());
let a = Number(prompt());
let b = Number(prompt());
let score = 2 * Y + a - b;

if (score < 0) score = 0;
if (Y + a + b >= 40) score -= 10;
let res = "FAIL";
if (score >= 50) res = "PASS";
alert(score + " " + res);