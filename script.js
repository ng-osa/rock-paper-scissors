const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");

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
      console.log("Draw! You had the same choice");
    } else if (humanSelection === "rock" && computerSelection === "paper") {
      console.log("You lose! Paper beats Rock");
      ++computerScore;
    } else if (humanSelection === "rock" && computerSelection === "scissors") {
      console.log("You win! Rock beats Scissors");
      ++humanScore;
    } else if (humanSelection === "paper" && computerSelection === "rock") {
      console.log("You win! Paper beats Rock");
      ++humanScore;
    } else if (humanSelection === "paper" && computerSelection === "scissors") {
      console.log("You lose! Scissors beats Paper");
      ++computerScore;
    } else if (humanSelection === "scissors" && computerSelection === "rock") {
      console.log("You lose! Rock beats Scissors");
      ++computerScore;
    } else if (humanSelection === "scissors" && computerSelection === "paper") {
      console.log("You win! Scissors beats Paper");
      ++humanScore;
    }
  }

  function showScore() {
    if (humanScore > computerScore) {
      console.log("You won the game! :)");
      console.log(`You: ${humanScore}`);
      console.log(`Computer: ${computerScore}`);
    } else if (computerScore > humanScore) {
      console.log("Sorry, you lost :(")
      console.log(`Computer: ${computerScore}`);
      console.log(`You: ${humanScore}`);
    } else {
      console.log("Wow! You managed to draw :0");
      console.log(`You: ${humanScore}`);
      console.log(`Computer: ${computerScore}`);
    }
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
}

playGame();
