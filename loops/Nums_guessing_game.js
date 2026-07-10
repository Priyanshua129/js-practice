let gameNumber = 10;
let userNumber = prompt("guess a number of the game: ");
while (userNumber != gameNumber) {
    userNumber = prompt("You guess a  wrong number, guess again: ");
}
console.log("congrulation you guess write number");