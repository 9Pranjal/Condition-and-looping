let n: number = 7;
let p: boolean = true;

for (let i: number = 2; i < n; i++) {

    if (n % i == 0) {
        p = false;
    }
}

if (p == true) {
    console.log("Prime");
} else {
    console.log("Not Prime");
}