let textarea = document.getElementById("text");
let btn = document.querySelector("button");
let count = 0;
textarea.addEventListener("keydown", function() {
    count++;
});
btn.addEventListener("click", function() {
    alert(`you pressed the kay ${count} times`);
});