const { fail } = require("node:assert");

let marks = [45, 78, 32, 90, 55, 28, 67];

for (let i = 1; i < marks; i++) {
    if (marks >= 40) {
        console.log("pass");
    } else {
        console.log("fail");
    }
}
console.log(marks)