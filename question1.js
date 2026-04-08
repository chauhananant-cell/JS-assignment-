let L = Number(prompt());
let R = Number(prompt());
let E = Number(prompt());

let count = 0;

for (let x = L; x <= R; x++) {
  if (x % E !== 0) {
    continue;
  }

  let s = x.toString();
  if (s.includes('0')) {
    continue;}

  let sum = 0;
  for (let i = 0; i < s.length; i++) {
    sum = sum + Number(s[i]);
  }
  let prime = true;
  if (sum <= 1) {
    prime = false;
  }
  for (let i = 2; i < sum; i++) {
    if (sum % i === 0) {
      prime = false;}
  }
  if (prime) {
    count++;
  }
}
alert(count);