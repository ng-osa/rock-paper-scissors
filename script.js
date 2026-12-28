const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");
const results = document.querySelector("#results");

// Create elements to show the result of each round, the current score and
//  winner.
const currentRound = document.createElement("div");
currentRound.id = "current";

const currentScore = document.createElement("div");
currentScore.id = "score";

const gameWinner = document.createElement("h2");

const roundResult = document.createElement("p");

const humScore = document.createElement("p");
const compScore = document.createElement("p");

// Button for playing again.
const newBtn = document.createElement("button");

function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3) + 1;
  if (computerChoice === 1) {
    computerChoice = "rock";
  } else if (computerChoice === 2) {
    computerChoice = "paper";
  } else {
    computerChoice = "scissors";
  }
  return computerChoice;
}

function playGame() {

  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanSelection) {
 
    let computerSelection = getComputerChoice();

    if (humanSelection === computerSelection) {
      roundResult.textContent = "Draw! You had the same choice";
    } else if (humanSelection === "rock" && computerSelection === "paper") {
      roundResult.textContent = "You lose! Paper beats Rock";
      ++computerScore;
    } else if (humanSelection === "rock" && computerSelection === "scissors") {
      roundResult.textContent = "You win! Rock beats Scissors";
      ++humanScore;
    } else if (humanSelection === "paper" && computerSelection === "rock") {
      roundResult.textContent = "You win! Paper beats Rock";
      ++humanScore;
    } else if (humanSelection === "paper" && computerSelection === "scissors") {
      roundResult.textContent = "You lose! Scissors beats Paper";
      ++computerScore;
    } else if (humanSelection === "scissors" && computerSelection === "rock") {
      roundResult.textContent = "You lose! Rock beats Scissors";
      ++computerScore;
    } else if (humanSelection === "scissors" && computerSelection === "paper") {
      roundResult.textContent = "You win! Scissors beats Paper";
      ++humanScore;
    }

    currentRound.appendChild(roundResult);

    results.appendChild(currentRound);

    showScore();

    showWinner();
  }

  function showScore() {
    humScore.textContent = `Your score: ${humanScore}`;
    currentScore.appendChild(humScore);
    
    compScore.textContent = `Computer score: ${computerScore}`;
    currentScore.appendChild(compScore);

    results.appendChild(currentScore);
  }

  function showWinner() {

    if (humanScore >= 5 && computerScore < 5) {
      gameWinner.textContent = "You won the game! :)";

      results.appendChild(gameWinner);
      
      // Disable the buttons after annoucing winner
      rock.disabled = true;
      paper.disabled = true;
      scissors.disabled = true;
      newButton();

    } else if (computerScore >= 5 && humanScore < 5) {
      gameWinner.textContent = "The computer won the game!";
      
      results.appendChild(gameWinner);

      rock.disabled = true;
      paper.disabled = true;
      scissors.disabled = true;
      newButton();
    }
  }

  function newButton() {
    newBtn.textContent = "Play again";
    results.appendChild(newBtn);
  }

  rock.addEventListener("click", () => {
    playRound("rock");
  });
  paper.addEventListener("click", () => {
    playRound("paper");
  });
  scissors.addEventListener("click", () => {
    playRound("scissors");
  });


  newBtn.addEventListener("click", () => {
    humanScore = 0;
    computerScore = 0;

    rock.disabled = false;
    paper.disabled = false;
    scissors.disabled = false;

    results.removeChild(gameWinner);
    results.removeChild(currentRound);
    results.removeChild(currentScore);
    results.removeChild(newBtn);
  });
}

playGame();
