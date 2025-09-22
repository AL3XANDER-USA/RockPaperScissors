// Function for random computer choice

function getComputerChoice(){
    let number = Math.floor(Math.random()*3);
    let choices = ["Rock","Paper","Scissors"];
    return choices[number];
}

//Score Keeping

let playerScore = 0;
let computerScore = 0;

function updateScore(){
    document.querySelector("#playerScore").textContent = playerScore;
    document.querySelector("#computerScore").textContent = computerScore;
}

// Play Function

function play(playerChoice){
    computerChoice = getComputerChoice()
    if (playerChoice === computerChoice) {
        document.querySelector("#score").textContent ="Tie!";
        playerScore++;
        computerScore++;
        updateScore();
    }

    else if ((playerChoice === "Rock" && computerChoice === "Scissors") ||
            (playerChoice === "Paper" && computerChoice === "Rock") ||
            (playerChoice === "Scissors" && computerChoice === "Paper")) {
                document.querySelector("#score").textContent ="Player Wins!";
                playerScore++;
                updateScore();
            }

    else {
        document.querySelector("#score").textContent ="Computer Wins!";
        computerScore++;
        updateScore();
    }

}

// Button Implementation

document.querySelector("#rockbtn").addEventListener("click", function(){
    play("Rock");
});

document.querySelector("#paperbtn").addEventListener("click", function(){
    play("Paper");
});

document.querySelector("#scissorsbtn").addEventListener("click", function(){
    play("Scissors");
});
