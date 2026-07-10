let array1 = [
    ["Priyanshu", 87],
    ["rohan", 80],
    ["Parteek", 33]
];
let result = {};
for (let arr of array1) {
    if (arr[1] >= 40) {
        result[arr[0]] = 'pass';
    } else {
        result[arr[0]] = 'fail';
    }
}
console.log(result);