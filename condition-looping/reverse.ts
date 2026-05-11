let n: number = 1234;
let r: number = 0;

while (n > 0) {

    let d: number = n % 10;

    r = r * 10 + d;

    n = Math.floor(n / 10);
}

console.log(r);