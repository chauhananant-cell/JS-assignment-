let n = Number(prompt());
let seed = Number(prompt());

for (let i = 0; i < 2; i++) {
    if (n % 2 === 0) {
    n = n - seed;}
    else {
    n = n * 2 + seed;}
}

let ans = "NO";
if (n >= 100 && n <= 999) {
  if (Math.floor(n / 10) % 10 === seed) {
    ans = "YES";}
}
alert(ans + " " + n);