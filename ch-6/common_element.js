// in this we will find out common elements form two arrays
let arr1 = [1, 2, 3, 4, 5];
let arr2 = [2, 3, 5];
let result = [];
for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
        if (arr1[i] === arr2[j]) {
            result.push(arr1[i]);
        }
    }
}
console.log(result);