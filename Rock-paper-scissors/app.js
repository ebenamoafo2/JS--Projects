// Create buttons for player choices
const choices = ["rock", "paper", "scissors"];
const body = document.body;

// Create a container for buttons
const buttonContainer = document.createElement("div");
buttonContainer.id = "button-container";
body.appendChild(buttonContainer);

// Create and append buttons for each choice
choices.forEach(choice => {
  const btn = document.createElement("button");
  btn.id = choice;
  btn.textContent = choice.charAt(0).toUpperCase() + choice.slice(1);
  buttonContainer.appendChild(btn);
});

// Create a div for displaying results
const resultsDiv = document.createElement("div");
resultsDiv.id = "results";
body.appendChild(resultsDiv);

// Create a div for displaying the running score
const scoreDiv = document.createElement("div");
scoreDiv.id = "score";
body.appendChild(scoreDiv);

// Initialize scores
let humanScore = 0;
let computerScore = 0;

// Function to get computer's random choice
function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

// Function to play a single round and update scores
function playRound(humanChoice, computerChoice) {
  if (humanScore >= 5 || computerScore >= 5) return; // Stop if game is over

  let resultText = "";
  if (humanChoice === computerChoice) {
    resultText = `It's a tie! Both chose ${humanChoice}.`;
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "paper") ||
    (humanChoice === "paper" && computerChoice === "rock")
  ) {
    humanScore++;
    resultText = `You win! ${humanChoice} beats ${computerChoice}.`;
  } else {
    computerScore++;
    resultText = `You lose! ${computerChoice} beats ${humanChoice}.`;
  }

  // Update results and score in DOM
  resultsDiv.textContent = resultText;
  scoreDiv.textContent = `Score: You ${humanScore} - Computer ${computerScore}`;

  // Announce winner if someone reaches 5 points
  if (humanScore === 5) {
    resultsDiv.textContent = "Congratulations! You won the game!";
  } else if (computerScore === 5) {
    resultsDiv.textContent = "Game over! The computer wins!";
  }
}

// Add event listeners to buttons
choices.forEach(choice => {
  document.getElementById(choice).addEventListener("click", () => {
    playRound(choice, getComputerChoice());
  });
});


