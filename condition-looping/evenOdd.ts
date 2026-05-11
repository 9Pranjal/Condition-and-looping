let from: number = 1;
let to: number = 50;

for (let i: number = from; i <= to  ; i++) {

    if (i % 2 == 0) {
        console.log(i + " Even");
    } else {
        console.log(i + " Odd");
    }
}