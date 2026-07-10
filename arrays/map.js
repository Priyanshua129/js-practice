// const nums = [2, 4, 6, 8, 10];
// let result = nums.map(function(num) {
//     return num * 2;
// })
// console.log(result);

const nums = [2, 4, 6, 8, 10];
let result = nums.map((num) => {
    console.log("after first map", num);
    return num * 2;
}).map(function(num) {
    console.log("after second map", num);
    return num + 5;
}).filter(function(num) {
    console.log("after filter", [num]);
    return num > 20;
})
console.log(result);