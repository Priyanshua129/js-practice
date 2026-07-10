function agechecker() {
    let a = Number(document.getElementById("age").value);
    if (age >= 18) {
        document.getElementById("result").innerText = "you are eligible for voting";
    } else {
        document.getElementById("result").innerText = "you are not eligible for voting";
    }
}