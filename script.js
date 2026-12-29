// Bubble Hit Game - by Ravindra Singh

const $ = (id) => document.getElementById(id);

const gameArea = $("gamedisplay");
const resultScreen = $("displayhied");
const nextButton = $("nextLevel");

const MAX_LEVEL = 100;
const SAVE_KEY = "bubbleHitUnlockedLevel";

let level = 1;
let unlockedLevel = 1;
let score = 0;
let time = 60;
let hits = 0;
let goal = 10;
let target = 0;
let timer;
let playing = false;

// get saved level
try {
  const saved = Number(localStorage.getItem(SAVE_KEY)) || 1;
  unlockedLevel = Math.max(1, Math.min(MAX_LEVEL, saved));
} catch (e) {
  unlockedLevel = 1;
}

function saveLevel(newLevel) {
  unlockedLevel = Math.max(unlockedLevel, newLevel);
  try {
    localStorage.setItem(SAVE_KEY, unlockedLevel);
  } catch (e) {
    console.warn("Level not saved", e);
  }
}

function getDifficulty() {
  if (level <= 10) return "EASY";
  if (level <= 30) return "MEDIUM";
  if (level <= 50) return "HARD";
  if (level <= 75) return "VERY HARD";
  return "EXTREME";
}

function getGoal() {
  if (level <= 5) return 10;
  if (level <= 10) return 12;
  if (level <= 20) return 14;
  if (level <= 30) return 16;
  if (level <= 40) return 18;
  return 20;
}

// biggest number shown on bubbles
function getNumberLimit() {
  if (level <= 5) return 10;
  if (level <= 10) return 20;
  if (level <= 20) return 30;
  if (level <= 40) return 40;
  return 40 + Math.ceil((level - 40) / 10) * 10;
}

function newTarget() {
  target = Math.floor(Math.random() * (getNumberLimit() + 1));
  $("targetNumber").textContent = target;
  $("targetNumber").animate(
    [
      { transform: "scale(.7)", opacity: 0.5 },
      { transform: "scale(1.15)", opacity: 1 },
      { transform: "scale(1)", opacity: 1 }
    ],
    { duration: 300, easing: "ease-out" }
  );
}

function makeBubbles() {
  const width = window.innerWidth;
  const size = width <= 360 ? 34 : width <= 600 ? 39 : width <= 900 ? 46 : 52;
  const gap = width <= 600 ? 7 : width <= 900 ? 8 : 10;
  const columns = Math.max(1, Math.floor((gameArea.clientWidth + gap) / (size + gap)));
  const total = Math.max(100 + (level - 1) * 4, columns * 10);

  // fill numbers 0 to limit again and again
  const limit = getNumberLimit();
  const numbers = [];
  for (let i = 0; i < total; i++) {
    numbers.push(i % (limit + 1));
  }

  // add extra copies of the target number
  const copies = Math.min(12, 1 + Math.floor((level - 1) / 8));
  for (let i = 0; i < copies; i++) {
    numbers[i] = target;
  }

  // shuffle
  for (let i = numbers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
  }

  gameArea.innerHTML = "";
  numbers.forEach((number, i) => {
    const bubble = document.createElement("button");
    bubble.type = "button";
    bubble.className = "bubble";
    bubble.textContent = number;
    bubble.setAttribute("aria-label", "Bubble " + number);
    bubble.style.animationDelay = Math.min(i * 0.0015, 0.2) + "s";
    gameArea.appendChild(bubble);
  });
}

function updateProgress() {
  $("progressText").textContent = `Level ${level} / ${MAX_LEVEL} • Hits ${hits}/${goal}`;
  $("progressbar").style.width = (hits / goal) * 100 + "%";
}

function startGame(newLevel) {
  clearInterval(timer);

  level = newLevel;
  goal = getGoal();
  hits = 0;
  score = 0;
  time = 60;
  playing = true;

  $("levelval").textContent = level;
  $("difficulty").textContent = getDifficulty();
  $("difficulty").dataset.mode = getDifficulty().toLowerCase().replace(" ", "-");
  $("score").textContent = score;
  $("timer").textContent = time;
  $("timer").style.color = "#ffbd59";
  resultScreen.classList.remove("show");

  updateProgress();
  newTarget();
  makeBubbles();

  timer = setInterval(() => {
    time--;
    $("timer").textContent = time;
    if (time <= 10) $("timer").style.color = "#ff657c";
    if (time <= 0) showResult(false);
  }, 1000);
}

function showResult(won) {
  playing = false;
  clearInterval(timer);

  $("finalscore").textContent = score;
  $("finallevel").textContent = level;
  $("finalhits").textContent = `${hits}/${goal}`;

  const lastLevel = level === MAX_LEVEL;

  if (!won) {
    $("resultIcon").textContent = "⏱️";
    $("resultTitle").textContent = "TIME'S UP!";
    $("resultMessage").textContent = `You completed ${hits}/${goal} hits. Try again!`;
  } else if (lastLevel) {
    $("resultIcon").textContent = "👑";
    $("resultTitle").textContent = "YOU BEAT ALL 100 LEVELS!";
    $("resultMessage").textContent = "Amazing! You completed all 100 levels!";
  } else {
    $("resultIcon").textContent = "🏆";
    $("resultTitle").textContent = "LEVEL COMPLETE!";
    $("resultMessage").textContent = `Great job! Level ${level} cleared. Ready for Level ${level + 1}?`;
  }

  nextButton.style.display = won && !lastLevel ? "block" : "none";
  resultScreen.classList.add("show");
}

function animateScore() {
  $("score").animate(
    [
      { transform: "scale(1)", color: "#7c9dff" },
      { transform: "scale(1.35)", color: "#35e9bd" },
      { transform: "scale(1)", color: "#7c9dff" }
    ],
    { duration: 300, easing: "ease-out" }
  );
}

gameArea.addEventListener("click", (event) => {
  const bubble = event.target.closest(".bubble");
  if (!playing || !bubble || bubble.disabled) return;

  // wrong bubble: shake it
  if (Number(bubble.textContent) !== target) {
    bubble.classList.remove("wrong");
    void bubble.offsetWidth; // restarts the animation
    bubble.classList.add("wrong");
    return;
  }

  bubble.classList.add("correct");
  bubble.disabled = true;
  score += 10;
  hits++;
  $("score").textContent = score;
  animateScore();
  updateProgress();

  if (hits >= goal) {
    playing = false;
    clearInterval(timer);
    setTimeout(() => {
      if (level < MAX_LEVEL) saveLevel(level + 1);
      showResult(true);
    }, 250);
    return;
  }

  setTimeout(() => {
    if (!playing) return;
    newTarget();
    makeBubbles();
  }, 180);
});

$("restart").addEventListener("click", () => startGame(level));
nextButton.addEventListener("click", () => startGame(level + 1));

// remake bubbles only when screen width changes
let lastWidth = window.innerWidth;
let resizeTimer;

window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    if (playing) makeBubbles();
  }, 250);
});

startGame(unlockedLevel);
