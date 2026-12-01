
// JavaScript Variables

let playerScore = 0;
let computerScore = 0;

// Game Function

function playGame(playerMove) {

    // Computer Random Choice

    const choices = ["Rock", "Paper", "Scissors"];

    const computerMove =
        choices[Math.floor(Math.random() * choices.length)];

      
    // Show Choices
    const playerChoice = 
        document. getElementById("playerChoice");
    const computerChoice =
        document. getElementById("computerChoice");

    // Winner colors
      playerChoice.classList.remove("winner");
      computerChoice.classList.remove("winner");
    
    //image

    const images = {
    Rock:"/javascript/rock.png",
    Paper:"/javascript/paper.png",
    Scissors:"/javascript/scissor.png"
    };


        document.getElementById("playerChoice").src =
         images[playerMove];

        document.getElementById("computerChoice").src =
         images[computerMove];

    // Winner Logic

    if (playerMove === computerMove) {

        document.getElementById("result").innerHTML =
            "<img src='/javascript/draw.png' width ='150'> <br> IT'S A DRAW! ";

        document.getElementById("message").textContent =
            "Both Selected " + playerMove;

    }

    else if (
        (playerMove === "Rock" && computerMove === "Scissors") ||
        (playerMove === "Paper" && computerMove === "Rock") ||
        (playerMove === "Scissors" && computerMove === "Paper")
    ) {

        playerScore++;
        
        playerChoice.classList.add("winner");

        document.getElementById("result").innerHTML =
            "<img src='/javascript/win.png' width ='150'> <br> YOU WIN ";

        document.getElementById("message").textContent =
            playerMove + " Beats " + computerMove;

    }

    else {

        computerScore++;
        
        computerChoice.classList.add("winner");

        document.getElementById("result").innerHTML =
            "<img src='/javascript/lose.png' width ='150'><br>COMPUTER WINS";

        document.getElementById("message").textContent =
            computerMove + " Beats " + playerMove;

    }

    // Update Score

    document.getElementById("playerScore").textContent =
        playerScore;

    document.getElementById("computerScore").textContent =
        computerScore;

}

// Reset Function

function resetGame() {

    playerScore = 0;
    computerScore = 0; 

    const playerarray = ["/javascript/you.png", "/javascript/computer.png"];

    //Reset Score

    document.getElementById("playerScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;
    
    // Remove winner Effect

    document.getElementById("playerChoice").classList.remove("winner");
    document.getElementById("computerChoice").classList.remove("winner");
    
   // reset Images

   document.getElementById("playerChoice").src =
    playerarray[0];
   document.getElementById("computerChoice").src =
    playerarray[1];

    // Reset Result

    document.getElementById("result").textContent =
        "MAKE YOUR MOVE!";

    document.getElementById("message").textContent =
        "Choose Your Weapon";

}
 

