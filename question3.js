let N = Number(prompt());
let E = Number(prompt());
let k = 0;

while (k <= 100000) {
  let val = N + k;
  let s = val.toString();
  let rev = s.split('').reverse().join('');

  if (val % E === 0 && s === rev) {
    alert(k);
    break;}
    k++;
}
if (k > 100000) alert(-1);