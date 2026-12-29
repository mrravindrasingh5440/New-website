
/* ==========================================
   B - BUBBLE HIT GAME
   LEVEL 1 TO 100
   Created by Ravindra Singh
========================================== */

// DOM ELEMENTS

const gameDisplay = document.querySelector("#gamedisplay");

const timerDisplay = document.querySelector("#timer");
const scoreDisplay = document.querySelector("#score");

const levelDisplay = document.querySelector("#levelval");
const difficultyDisplay = document.querySelector("#difficulty");

const targetDisplay = document.querySelector("#targetNumber");

const gameOverScreen = document.querySelector("#displayhied");

const finalScoreDisplay = document.querySelector("#finalscore");
const finalLevelDisplay = document.querySelector("#finallevel");
const finalHitsDisplay = document.querySelector("#finalhits");

const resultTitle = document.querySelector("#resultTitle");
const resultMessage = document.querySelector("#resultMessage");
const resultIcon = document.querySelector("#resultIcon");

const restartButton = document.querySelector("#restart");
const nextLevelButton = document.querySelector("#nextLevel");

const progressBar = document.querySelector("#progressbar");
const progressText = document.querySelector("#progressText");


// GAME SETTINGS

const MAX_LEVEL = 100;
const STORAGE_KEY = "bubbleHitUnlockedLevel";

let score = 0;
let time = 60;

let targetNumber = 0;

let timerInterval = null;

let gameRunning = false;

let currentLevel = 1;
let unlockedLevel = 1;

let totalBubbles = 100;
let numberLimit = 10;

let targetCopies = 1;

let levelHits = 0;
let levelGoal = 10;


// LOAD SAVED LEVEL

try {
  unlockedLevel = Math.max(
    1,
    Math.min(
      MAX_LEVEL,
      Number(localStorage.getItem(STORAGE_KEY)) || 1
    )
  );

} catch (error) {
  unlockedLevel = 1;
}


// DIFFICULTY SYSTEM

function getDifficulty(level) {

  if (level <= 10) {
    return "EASY";
  }

  if (level <= 30) {
    return "MEDIUM";
  }

  if (level <= 50) {
    return "HARD";
  }

  if (level <= 75) {
    return "VERY HARD";
  }

  return "EXTREME";
}


// HIT GOAL SYSTEM
// Minimum 10 hits
// Maximum 20 hits

function getLevelGoal(level) {

  if (level <= 5) {
    return 10;
  }

  if (level <= 10) {
    return 12;
  }

  if (level <= 20) {
    return 14;
  }

  if (level <= 30) {
    return 16;
  }

  if (level <= 40) {
    return 18;
  }

  return 20;
}


// NUMBER RANGE SYSTEM

function getNumberLimit(level) {

  if (level <= 5) {
    return 10;
  }

  if (level <= 10) {
    return 20;
  }

  if (level <= 20) {
    return 30;
  }

  if (level <= 40) {
    return 40;
  }

  return Math.min(
    999,
    40 + Math.ceil(
      (level - 40) / 10
    ) * 10
  );
}


// CONFIGURE LEVEL

function configureLevel(level) {

  currentLevel = Math.max(
    1,
    Math.min(MAX_LEVEL, level)
  );

  // BUBBLE COUNT

  totalBubbles =
    100 + (currentLevel - 1) * 4;


  // NUMBER RANGE

  numberLimit =
    getNumberLimit(currentLevel);


  // TARGET COPIES

  targetCopies = Math.min(
    12,
    1 + Math.floor(
      (currentLevel - 1) / 8
    )
  );


  // HIT GOAL

  levelGoal =
    getLevelGoal(currentLevel);

  levelHits = 0;


  // UPDATE UI

  levelDisplay.textContent =
    currentLevel;

  difficultyDisplay.textContent =
    getDifficulty(currentLevel);

  difficultyDisplay.dataset.mode =
    getDifficulty(currentLevel)
      .toLowerCase()
      .replaceAll(" ", "-");

  progressText.textContent =
    `Level ${currentLevel} / ${MAX_LEVEL} • Hits 0/${levelGoal}`;

  progressBar.style.width = "0%";

}


// RANDOM NUMBER

function randomNumber() {

  return Math.floor(
    Math.random() * (numberLimit + 1)
  );

}


// GENERATE TARGET NUMBER

function generateHitNumber() {

  targetNumber = randomNumber();

  targetDisplay.textContent =
    targetNumber;

  targetDisplay.animate(
    [
      {
        transform: "scale(.7)",
        opacity: .5
      },

      {
        transform: "scale(1.15)",
        opacity: 1
      },

      {
        transform: "scale(1)",
        opacity: 1
      }
    ],

    {
      duration: 300,
      easing: "ease-out"
    }
  );

}


// UPDATE SCORE

function updateScore() {

  score += 10;

  scoreDisplay.textContent =
    score;

  scoreDisplay.animate(
    [
      {
        transform: "scale(1)",
        color: "#7c9dff"
      },

      {
        transform: "scale(1.35)",
        color: "#35e9bd"
      },

      {
        transform: "scale(1)",
        color: "#7c9dff"
      }
    ],

    {
      duration: 300,
      easing: "ease-out"
    }
  );

}


// GENERATE BUBBLES

function generateBubbles() {

  gameDisplay.innerHTML = "";

  const screenWidth =
    window.innerWidth;

  let bubbleSize =
    screenWidth <= 360 ? 34 :
    screenWidth <= 600 ? 39 :
    screenWidth <= 900 ? 46 : 52;

  let gap =
    screenWidth <= 600 ? 7 :
    screenWidth <= 900 ? 8 : 10;

  const areaWidth =
    gameDisplay.clientWidth;

  const columns = Math.max(
    1,
    Math.floor(
      (areaWidth + gap) /
      (bubbleSize + gap)
    )
  );

  const bubbleCount = Math.max(
    totalBubbles,
    columns * 10
  );


  // REPEATING NUMBERS
  // Example: 0,1,2,3...10,0,1,2...10

  const bubbleNumbers = Array.from(
    {
      length: bubbleCount
    },

    (_, index) => {

      return index % (numberLimit + 1);

    }
  );


  // GUARANTEE TARGET NUMBER

  for (
    let i = 0;
    i < targetCopies &&
    i < bubbleNumbers.length;
    i++
  ) {

    bubbleNumbers[i] =
      targetNumber;

  }


  // SHUFFLE BUBBLES

  for (
    let i = bubbleNumbers.length - 1;
    i > 0;
    i--
  ) {

    const j = Math.floor(
      Math.random() * (i + 1)
    );

    [
      bubbleNumbers[i],
      bubbleNumbers[j]
    ] = [
      bubbleNumbers[j],
      bubbleNumbers[i]
    ];

  }


  // CREATE BUBBLES

  const fragment =
    document.createDocumentFragment();

  bubbleNumbers.forEach(
    (number, index) => {

      const bubble =
        document.createElement("button");

      bubble.type = "button";

      bubble.className = "bubble";

      bubble.textContent = number;

      bubble.dataset.number =
        number;

      bubble.setAttribute(
        "aria-label",
        `Bubble ${number}`
      );

      bubble.style.animationDelay =
        `${Math.min(index * 0.0015, 0.2)}s`;

      fragment.appendChild(bubble);

    }
  );

  gameDisplay.appendChild(fragment);

}


// UPDATE PROGRESS

function updateProgress() {

  progressText.textContent =
    `Level ${currentLevel} / ${MAX_LEVEL} • Hits ${levelHits}/${levelGoal}`;

  const percentage =
    (levelHits / levelGoal) * 100;

  progressBar.style.width =
    `${Math.min(100, percentage)}%`;

}


// SAVE UNLOCKED LEVEL

function saveUnlockedLevel() {

  try {

    localStorage.setItem(
      STORAGE_KEY,
      String(unlockedLevel)
    );

  } catch (error) {

    console.warn(
      "Could not save level",
      error
    );

  }

}


// START TIMER

function startTimer() {

  clearInterval(timerInterval);

  timerInterval = setInterval(
    () => {

      if (!gameRunning) {
        return;
      }

      time--;

      timerDisplay.textContent =
        time;


      // LOW TIME WARNING

      if (time <= 10) {

        timerDisplay.style.color =
          "#ff657c";

      }


      // TIME UP

      if (time <= 0) {

        endGame(false);

      }

    },

    1000
  );

}


// SHOW RESULT SCREEN

function showResult(won) {

  gameRunning = false;

  clearInterval(timerInterval);

  finalScoreDisplay.textContent =
    score;

  finalLevelDisplay.textContent =
    currentLevel;

  finalHitsDisplay.textContent =
    `${levelHits}/${levelGoal}`;

  gameOverScreen.classList.add("show");


  if (won) {

    resultIcon.textContent =
      currentLevel === MAX_LEVEL
        ? "👑"
        : "🏆";

    resultTitle.textContent =
      currentLevel === MAX_LEVEL
        ? "YOU BEAT ALL 100 LEVELS!"
        : "LEVEL COMPLETE!";

    resultMessage.textContent =
      currentLevel === MAX_LEVEL

        ? "Amazing! You completed all 100 levels!"

        : `Great job! Level ${currentLevel} cleared. Ready for Level ${currentLevel + 1}?`;

    nextLevelButton.style.display =
      currentLevel === MAX_LEVEL
        ? "none"
        : "block";

  }

  else {

    resultIcon.textContent =
      "⏱️";

    resultTitle.textContent =
      "TIME'S UP!";

    resultMessage.textContent =
      `You completed ${levelHits}/${levelGoal} hits. Try again!`;

    nextLevelButton.style.display =
      "none";

  }

}


// END GAME

function endGame(won) {

  showResult(won);

}


// BUBBLE CLICK EVENT

gameDisplay.addEventListener(
  "click",

  (event) => {

    if (!gameRunning) {
      return;
    }

    const bubble =
      event.target.closest(".bubble");

    if (!bubble) {
      return;
    }

    if (bubble.disabled) {
      return;
    }

    const clickedNumber =
      Number(bubble.dataset.number);


    // CORRECT HIT

    if (clickedNumber === targetNumber) {

      bubble.classList.add("correct");

      bubble.disabled = true;

      updateScore();

      levelHits++;

      updateProgress();


      // LEVEL COMPLETE

      if (levelHits >= levelGoal) {

        gameRunning = false;

        clearInterval(timerInterval);

        setTimeout(
          () => {

            if (
              currentLevel < MAX_LEVEL
            ) {

              unlockedLevel = Math.max(
                unlockedLevel,
                currentLevel + 1
              );

              saveUnlockedLevel();

            }

            endGame(true);

          },

          250
        );

        return;

      }


      // GENERATE NEXT TARGET

      setTimeout(
        () => {

          if (!gameRunning) {
            return;
          }

          generateHitNumber();

          generateBubbles();

        },

        180
      );

    }


    // WRONG HIT

    else {

      bubble.classList.remove("wrong");

      void bubble.offsetWidth;

      bubble.classList.add("wrong");

    }

  }

);


// START GAME

function startGame(level = currentLevel) {

  clearInterval(timerInterval);

  configureLevel(level);

  score = 0;

  time = 60;

  gameRunning = true;


  // UPDATE UI

  scoreDisplay.textContent =
    score;

  timerDisplay.textContent =
    time;

  timerDisplay.style.color =
    "#ffbd59";


  // HIDE RESULT SCREEN

  gameOverScreen.classList.remove("show");


  // GENERATE GAME

  generateHitNumber();

  generateBubbles();


  // START TIMER

  startTimer();

}


// RETRY CURRENT LEVEL

restartButton.addEventListener(
  "click",

  () => {

    startGame(currentLevel);

  }
);


// NEXT LEVEL

nextLevelButton.addEventListener(
  "click",

  () => {

    if (
      currentLevel >= MAX_LEVEL
    ) {
      return;
    }

    const next =
      currentLevel + 1;

    unlockedLevel = Math.max(
      unlockedLevel,
      next
    );

    saveUnlockedLevel();

    startGame(next);

  }
);


// RESIZE EVENT

let resizeTimeout = null;
let lastWidth = window.innerWidth;

window.addEventListener(
  "resize",

  () => {

    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(
      () => {

        // Height-only changes (phone address bar)
        // must not reshuffle the bubbles

        if (window.innerWidth === lastWidth) {
          return;
        }

        lastWidth = window.innerWidth;

        if (gameRunning) {

          generateBubbles();

        }

      },

      250
    );

  }
);


// START AT HIGHEST UNLOCKED LEVEL

startGame(unlockedLevel);
