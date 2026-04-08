let L = Number(prompt());
let seed = Number(prompt());
let sum = 0;
let i = 0;

while (sum < L) {
  i++;
  if (i % (seed + 1) !== 0) {
    sum += i;}
}
alert(i + " " + sum);