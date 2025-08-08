

const choices = ["rock", "paper", "scissors"];

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}





function getHumanChoice(){
   let choice = prompt("Enter Rock, Paper, or Scissors:").toLowerCase();
  return choice;
}



let humanScore = 0;
let computerScore = 0;


function playRound(humanChoice, computerChoice) {
  if (humanChoice === null || humanChoice === "") {
    alert("Input either Rock, Paper or Scissors");
    return;
  }

  humanChoice = humanChoice.toLowerCase();

  if (humanChoice === computerChoice) {
    return "It's a tie";
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "paper") ||
    (humanChoice === "paper" && computerChoice === "rock")
  ) {
    humanScore++;
    return `You win! ${humanChoice} beats ${computerChoice}`;
  } else {
    computerScore++;
    return `You lose! ${computerChoice} beats ${humanChoice}`;
  }
}
 


function playGame(){
for (let i = 0; i < 5; i++){
  const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
const result = playRound(humanSelection, computerSelection); 
 console.log(result); 
  console.log(`Score => You: ${humanScore}, Computer: ${computerScore}`);
}
if(humanScore > computerScore){
  console.log("You win");

}else if(humanScore < computerScore){
  console.log('You lost');
} else{
  console.log("Tts a tie!");
}
}

playGame();