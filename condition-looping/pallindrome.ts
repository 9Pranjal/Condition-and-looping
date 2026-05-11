let n: number = 121;
let a: number = n;
let r: number = 0;

while (n > 0) {

    let d: number = n % 10;

    r = r * 10 + d;

    n = Math.floor(n / 10);
}

if (a == r) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}