function showmessage() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let country = document.getElementById("country").value;
    let message = "Welcome" + name + "! your are " + age + "years old from" + country + ".";
    document.getElementById("result").innerText = message;
}

// function showMessage() {
//     let name = document.getElementById("name").value;
//     let age = document.getElementById("age").value;
//     let country = document.getElementById("country").value;

//     let message = "Welcome " + name + "! You are " + age + " years old from " + country + ".";

//     document.getElementById("result").innerText = message;
// }