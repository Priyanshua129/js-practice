let str = "priyanshu";
let count = 0;
for (const char of str) {
    if (char == "a" || char == "e" || char == "i" || char == "o" || char == "u") {
        count++;
    }
}
console.log(str);
console.log(count);