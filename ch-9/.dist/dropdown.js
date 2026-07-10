let game = document.getElementById("games")
game.addEventListener("change", function() {
    document.getElementById("result").innerText = "you  are select in " + game.value;
});