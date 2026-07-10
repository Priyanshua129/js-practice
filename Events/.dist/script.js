let button = document.getElementById('btn');

// button.addEventListener("click", function() {
// let arr = ["red", "green", "blue", "yellow", "hotpink", "orange", "purple"];
// let random = (Math.floor(Math.random() * arr.length));
// console.log(arr[random]);
//     button.style.backgroundColor = arr[random];
// });

button.addEventListener('click', function() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    let colors = `rgb(${r}, ${g}, ${b})`;
    button.style.backgroundColor = colors;
})