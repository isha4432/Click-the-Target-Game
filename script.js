let score = 0;
let time = 10;

const target = document.getElementById("target");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");

// Move target randomly
function moveTarget() {
  const maxX = 350;
  const maxY = 350;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  target.style.left = x + "px";
  target.style.top = y + "px";
}

// Click event
target.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = score;
});

// Move target continuously
let moveInterval = setInterval(moveTarget, 800);

// Timer
let timerInterval = setInterval(() => {
  time--;
  timeDisplay.textContent = time;

  if (time <= 0) {
    clearInterval(timerInterval);
    clearInterval(moveInterval);

    target.style.display = "none";
    alert("Game Over! Your Score: " + score);
  }
}, 1000);

// Start
moveTarget();