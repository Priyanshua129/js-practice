let arr = ['apple', 'banana', 'apple', 'mango', 'banana', 'apple'];
let banana = 0;
let apple = 0;
let mango = 0;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 'apple') {
        apple++
    } else if (arr[i] === 'mango') {
        mango++;
    } else if (arr[i] === 'banana') {
        banana++;
    }
}
// console.log(`apple is ${apple} and banana is ${banana} and mango is ${mango}`);

arr.reduce((fruits) => {
    if (fruits.includes("apple")) {
        fruits++
    }
    if (fruits.includes("mango")) {
        fruits++
    }
    if (fruits.includes("banana")) {
        fruits++
    }

})
console.log(fruits);