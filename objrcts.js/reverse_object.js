let reverseObj = { a: 1, b: 2, c: 3 };
let newObj = {};
for (let keys in reverseObj) {
    let value = reverseObj[keys];
    newObj[value] = keys;
}
console.log(newObj);