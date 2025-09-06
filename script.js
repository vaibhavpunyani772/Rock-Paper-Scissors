let userScore = 0;
let comScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.getElementById("msg");
const userScorePara = document.querySelector("#userScore");
const comScorePara = document.querySelector("#comScore");

const genCompChoice = () => {
  const options = ["rock", "paper", "Scissor"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerText = "The game was draw. Play again!";
  msg.style.backgroundColor = "black";
};

const ShowWinner = (userWin, userChoice, ComChoice) => {
  if (userWin === true) {
    userScore++;
    userScorePara.innerText = userScore;

    msg.innerText = `You Win! your ${userChoice} beats ${ComChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    comScore++;
    comScorePara.innerText = comScore;

    msg.innerText = `Computer Win! ${ComChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  console.log("user choice is = ", userChoice);
  // computer choice
  const comChoice = genCompChoice();
  console.log("computer choice is = ", comChoice);

  if (userChoice === comChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = comChoice === "paper" ? false : true;
    } else if (userChoice === "Scissor") {
      userWin = comChoice === "rock" ? false : true;
    } else {
      userWin = comChoice === "Scissor" ? false : true;
    }
    ShowWinner(userWin, userChoice, comChoice);
  }
};

const resetGame = () => {
  userScore = 0;
  comScore = 0;

  // Reset displayed scores
  document.getElementById("userScore").innerText = userScore;
  document.getElementById("comScore").innerText = comScore;

  // Reset message
  msg.innerText = "Game reset! Play again.";
  msg.style.backgroundColor = "black";
};

document.getElementById("resetBtn").addEventListener("click", resetGame);

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
