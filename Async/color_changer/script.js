const startBtn = document.querySelector('.start');
const stopBtn = document.querySelector('.stop');
let randomColor = function() {
    let hexColor = "0123456789ABCDEF";
    let colorValue = "#";
    for (let i = 0; i < 6; i++) {
        colorValue += hexColor[Math.floor(Math.random() * 16)];
    }
    return colorValue;
};
let intervalId;
let startChangingColors = function() {
    if (intervalId == null) {
        intervalId = setInterval(colorGenerator, 1000);

    }

    function colorGenerator() {
        document.body.style.backgroundColor = randomColor();
    }

};

let stopChangingColors = function() {
    clearInterval(intervalId);
    intervalId = null;
}
startBtn.addEventListener('click', startChangingColors);
stopBtn.addEventListener('click', stopChangingColors);