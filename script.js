// Function for random computer choice
function getComputerChoice(){
    let number = Math.floor(Math.random()*3);
    choices = ["Rock","Paper","Scissors"];
    return choices[number];
}

// Play Function

function play(playerChoice){
    computerChoice = getComputerChoice()
    if (playerChoice === computerChoice) {
        console.log("Tie");
    }

    else if ((playerChoice === "Rock" && computerChoice === "Scissors") ||
            (playerChoice === "Paper" && computerChoice === "Rock") ||
            (playerChoice === "Scissors" && computerChoice === "Paper")) {
                console.log("Player wins");
            }

    else {
        console.log("Computer wins");
    }

}

// Button Implementation

document.getElementById("rockbtn").addEventListener("click", function(){
    play("Rock");
});

document.getElementById("paperbtn").addEventListener("click", function(){
    play("Paper");
});

document.getElementById("scissorsbtn").addEventListener("click", function(){
    play("Scissors");
});
