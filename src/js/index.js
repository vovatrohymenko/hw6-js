////////////1////////////
let q = 1;

while (q <= 10) {
  console.log(q);
  q++;
}
////////////2////////////
for (let w = 2; w <= 20; w++) {
  if (w % 2 !== 0) {
    continue;
  }
  console.log(w);
}
////////////3////////////
for (let e = 1; e <= 10; e++) {
  console.log(`7 x ${e} = ${7 * e}`);
}
////////////4////////////
const n = 10;

for (let r = 1; r <= 20; r++) {
  if (r >= n) {
    break;
  }
  console.log(r);
}
////////////5////////////
let t = 1;

while (t <= 20) {
  if (t % 3 === 0) {
    t++;
    continue;
  }

  console.log(t);
  t++;
}
