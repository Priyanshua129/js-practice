let num = 121;
for (let i = 0; i < num; i++) {
    if ((num % 1 === 0 && num % num === 0) && num % 2 !== 0) {
        console.log("number is prime");
    } else {
        console.log("Number is not prome");
    }
}