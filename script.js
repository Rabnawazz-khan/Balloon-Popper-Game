let score = 0;
let timeLeft = 60;
let level = 1;
let balloonSpeed = 6000;
let timerInterval, balloonInterval, levelInterval;

const popSound = document.getElementById("popSound");
const scoreBox = document.getElementById("score");
const highScoreBox = document.getElementById("highScore");
const timerBox = document.getElementById("timer");
const levelBox = document.getElementById("level");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const gameOverScreen = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");
const finalHighScore = document.getElementById("finalHighScore");

// Load High Score from localStorage
let highScore = localStorage.getItem("highScore") || 0;
highScoreBox.innerText = "High Score: " + highScore;

function startGame() {
  startBtn.style.display = "none";
  gameOverScreen.style.display = "none";

  score = 0;
  timeLeft = 60;
  level = 1;
  balloonSpeed = 6000;

  scoreBox.innerText = "Score: 0";
  timerBox.innerText = "Time: 60";
  levelBox.innerText = "Level: 1";

  timerInterval = setInterval(updateTimer, 1000);
  balloonInterval = setInterval(createBalloon, 700);
  levelInterval = setInterval(levelUp, 15000);
}

function updateTimer() {
  timeLeft--;
  timerBox.innerText = "Time: " + timeLeft;
  if (timeLeft <= 0) endGame();
}

function levelUp() {
  level++;
  levelBox.innerText = "Level: " + level;

  balloonSpeed -= 800;
  if (balloonSpeed < 2000) balloonSpeed = 2000;
}

function createBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");

  let randomLeft = Math.random() * (window.innerWidth - 80);
  balloon.style.left = randomLeft + "px";

  const randomColor = "hsl(" + Math.random() * 360 + ", 85%, 60%)";
  balloon.style.background = randomColor;

  balloon.style.animationDuration = balloonSpeed / 1000 + "s";

  balloon.addEventListener("click", () => {
    score++;
    scoreBox.innerText = "Score: " + score;

    popSound.currentTime = 0;
    popSound.play();

    balloon.remove();
  });

  document.body.appendChild(balloon);

  setTimeout(() => balloon.remove(), balloonSpeed);
}

function endGame() {
  clearInterval(timerInterval);
  clearInterval(balloonInterval);
  clearInterval(levelInterval);

  finalScore.innerText = "Score: " + score;

  // Update High Score
  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
  }

  finalHighScore.innerText = "High Score: " + highScore;
  highScoreBox.innerText = "High Score: " + highScore;

  gameOverScreen.style.display = "flex";
}

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);
