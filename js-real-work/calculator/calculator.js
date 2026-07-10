function calculate() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let opr = document.getElementById("opr").value;
    let res;

    if (opr === "+") {
        res = a + b;
    } else if (opr === "-") {
        res = a - b;
    } else if (opr === "*") {
        res = a * b;
    } else if (opr === "/") {
        res = b !== 0 ? a / b : "Error: Divide by 0";
    } else {
        res = "Invalid Operator";
    }

    document.getElementById("Result").innerText = "Result: " + res;
}