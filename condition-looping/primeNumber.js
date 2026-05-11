"use strict";
let n = 7;
let p = true;
for (let i = 2; i < n; i++) {
    if (n % i == 0) {
        p = false;
    }
}
if (p == true) {
    console.log("Prime");
}
else {
    console.log("Not Prime");
}
