const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let randomNum = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
// console.log(`Random number is ${randomNum} `);

function askQuestion() {

    rl.question("Guess a number between 1 to 100 : ", (input) => {
        let userInput = Number(input);
        attempts++;
        if (userInput === randomNum) {
            console.log("You guessed the right number!");
            console.log(`you guess the right number in ${attempts} attempts `)
            rl.close();
        } else if (userInput > randomNum) {
            console.log("You guessed the greater number form the random number");
            askQuestion();

        } else {
            console.log("You guessed the smaller number form the random number");
            askQuestion();

        }
    });
}
askQuestion();