let arr = [1, 2, 3, 3, 4, 5, 6];
// let s = new Set(arr);
// let result = [...s];
// console.log(result);
let arr1 = [];
for (let elements of arr) {
    if (arr1.includes(elements) === false) {
        arr1.push(elements);
    }
}
console.log(arr1);