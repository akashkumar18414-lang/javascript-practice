let arr = [10, -20, 30, -40, 50, -60, 0];

let positive = 0;
let negative = 0;
let zero = 0;

for (let i = 0; i < arr.length; i++) {

    if (arr[i] > 0) {
        positive++;
    }
    else if (arr[i] < 0) {
        negative++;
    }
    else {
        zero++;
    }
}

console.log("Positive =", positive);
console.log("Negative =", negative);
console.log("Zero =", zero);