let p = 0;
let n = 0;
let z = 0;

for (let i = -10; i <= 10; i++) {

    if (i > 0) {
        p++;
    }
    else if (i < 0) {
        n++;
    }
    else {
        z++;
    }
}

console.log("Positive =", p);
console.log("Negative =", n);
console.log("Zero =", z);