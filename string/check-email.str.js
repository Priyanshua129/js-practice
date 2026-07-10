const check = (str) => {
    if (str.includes("@") && str.includes(".")) {
        return ("valid email");
    } else {
        return ("invalid email");
    }
}
console.log(check("priyanshu@gmail.com"));