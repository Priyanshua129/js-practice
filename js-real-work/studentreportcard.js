function reportGenerator() {
    let name = document.getElementById("name").value;
    let Class = document.getElementById("Class").value;

    let m1 = parseInt(document.getElementById("sub1").value) || 0;
    let m2 = parseInt(document.getElementById("sub2").value) || 0;
    let m3 = parseInt(document.getElementById("sub3").valu) || 0;
    let total = m1 + m2 + m3;
    let average = total / 3;
    let report = "Name: " + name + "\n" +
        "Class: " + Class + "\n" +
        "Total: " + total + "\n" +
        "Average: " + average.toFixed(2) + "\n"

    document.getElementById("Result").innerText = report;
}