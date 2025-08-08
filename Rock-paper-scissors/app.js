// Array of possible choices for the game
const choices = ["rock", "paper", "scissors"];

// Function to randomly select the computer's choice
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Function to get the human player's choice via prompt
function getHumanChoice(){
   let choice = prompt("Enter Rock, Paper, or Scissors:").toLowerCase();
   return choice;
}

// Initialize scores for both players
let humanScore = 0;
let computerScore = 0;

// Function to play a single round and determine the winner
function playRound(humanChoice, computerChoice) {
  // Validate human input
  if (humanChoice === null || humanChoice === "") {
    alert("Input either Rock, Paper or Scissors");
    return;
  }
  humanChoice = humanChoice.toLowerCase();

  // Check for tie
  if (humanChoice === computerChoice) {
    return "It's a tie";
  } 
  // Check if human wins
  else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "paper") ||
    (humanChoice === "paper" && computerChoice === "rock")
  ) {
    humanScore++;
    return `You win! ${humanChoice} beats ${computerChoice}`;
  } 
  // Otherwise, computer wins
  else {
    computerScore++;
    return `You lose! ${computerChoice} beats ${humanChoice}`;
  }
}

// Function to play 5 rounds and display the final result
function playGame(){
  for (let i = 0; i < 5; i++){
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    const result = playRound(humanSelection, computerSelection); 
    console.log(result); 
    console.log(`Score => You: ${humanScore}, Computer: ${computerScore}`);
  }
  // Display overall winner
  if(humanScore > computerScore){
    console.log("You win");
  } else if(humanScore < computerScore){
    console.log('You lost');
  } else{
    console.log("Tts a tie!");
  }
}

// Start the game
playGame();