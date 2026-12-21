
function isLeap(y) {
    return (y % 400 === 0) ||
           (y % 4 === 0 && y % 100 !== 0);
}

console.log(isLeap(1900));
console.log(isLeap(2000)); 
console.log(isLeap(2024)); 
console.log(isLeap(2023)); 
