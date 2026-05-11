"use strict";
let n = 1234;
let r = 0;
while (n > 0) {
    let d = n % 10;
    r = r * 10 + d;
    n = Math.floor(n / 10);
}
console.log(r);
