let n: number = 5;

for (let i: number = 1; i <= n; i++) {

    let s: string = "";

    for (let j: number = 1; j <= i; j++) {

        s = s + j;
    }

    console.log(s);
}