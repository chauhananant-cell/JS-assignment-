let base = Number(prompt());
let dist = Number(prompt());
let late = Number(prompt());
let seed = Number(prompt());

let fare = base * 5 + dist;
if (late >= 10) fare += 10;
if (dist >= 10) fare += Math.floor(fare * 0.1);
if (seed % 2 === 1) fare -= seed;
else fare += seed;
fare = Math.round(fare / 5) * 5;
alert(fare);