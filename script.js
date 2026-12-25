
// =====================================
// BUBBLE HIT GAME
// Created by Ravindra Singh
// =====================================


// =====================================
// SELECT ELEMENTS
// =====================================

const gameDisplay = document.querySelector("#gamedisplay");

const hitValue = document.querySelector("#hitval");

const timerDisplay = document.querySelector("#timer");

const scoreDisplay = document.querySelector("#score");

const gameOverScreen = document.querySelector("#displayhied");

const finalScoreDisplay = document.querySelector("#finalscore");

const restartButton = document.querySelector("#restart");


// =====================================
// GAME VARIABLES
// =====================================

let score = 0;

let time = 60;

let targetNumber = 0;

let timerInterval = null;

let gameRunning = false;

let totalBubbles = 140;


// =====================================
// RANDOM NUMBER
// =====================================

function randomNumber() {

    return Math.floor(Math.random() * 100);

}


// =====================================
// GENERATE HIT NUMBER
// =====================================

function generateHitNumber() {

    targetNumber = randomNumber();

    hitValue.textContent = targetNumber;

    // Hit number animation

    hitValue.animate(
        [
            {
                transform: "scale(0.7)",
                opacity: 0.5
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


// =====================================
// UPDATE SCORE
// =====================================

function updateScore() {

    score += 10;

    scoreDisplay.textContent = score;

    // Score animation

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


// =====================================
// GENERATE BUBBLES
// =====================================

function generateBubbles() {

    gameDisplay.innerHTML = "";

    const screenWidth = window.innerWidth;

    let bubbleSize = 52;

    let gap = 10;

    // Responsive bubble sizes

    if (screenWidth <= 360) {

        bubbleSize = 34;
        gap = 7;

    }

    else if (screenWidth <= 600) {

        bubbleSize = 39;
        gap = 7;

    }

    else if (screenWidth <= 900) {

        bubbleSize = 46;
        gap = 8;

    }

    // Calculate columns

    const areaWidth = gameDisplay.clientWidth;

    const columns = Math.max(
        1,
        Math.floor(
            (areaWidth + gap) / (bubbleSize + gap)
        )
    );

    // Bubble quantity

    const bubbleCount = Math.max(
        totalBubbles,
        columns * 10
    );

    let bubbleNumbers = [];

    // Generate random numbers

    for (let i = 0; i < bubbleCount; i++) {

        bubbleNumbers.push(randomNumber());

    }

    // Make sure current target exists

    if (!bubbleNumbers.includes(targetNumber)) {

        const randomIndex = Math.floor(
            Math.random() * bubbleNumbers.length
        );

        bubbleNumbers[randomIndex] = targetNumber;

    }

    // Shuffle bubbles

    for (let i = bubbleNumbers.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [bubbleNumbers[i], bubbleNumbers[j]] =
            [bubbleNumbers[j], bubbleNumbers[i]];

    }

    // Create bubble elements

    bubbleNumbers.forEach((number, index) => {

        const bubble = document.createElement("div");

        bubble.classList.add("bubble");

        bubble.textContent = number;

        bubble.dataset.number = number;

        bubble.style.animationDelay =
            `${Math.min(index * 0.002, 0.25)}s`;

        gameDisplay.appendChild(bubble);

    });

}


// =====================================
// START TIMER
// =====================================

function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(function () {

        if (!gameRunning) {
            return;
        }

        time--;

        timerDisplay.textContent = time;

        // Timer warning animation

        if (time <= 10) {

            timerDisplay.style.color = "#ff657c";

            timerDisplay.animate(
                [
                    {
                        transform: "scale(1)"
                    },
                    {
                        transform: "scale(1.15)"
                    },
                    {
                        transform: "scale(1)"
                    }
                ],
                {
                    duration: 300
                }
            );

        }

        if (time <= 0) {

            endGame();

        }

    }, 1000);

}


// =====================================
// END GAME
// =====================================

function endGame() {

    gameRunning = false;

    clearInterval(timerInterval);

    finalScoreDisplay.textContent = score;

    gameOverScreen.classList.add("show");

}


// =====================================
// BUBBLE CLICK EVENT
// =====================================

gameDisplay.addEventListener("click", function (event) {

    if (!gameRunning) {
        return;
    }

    const clickedBubble = event.target.closest(".bubble");

    if (!clickedBubble) {
        return;
    }

    const clickedNumber = Number(
        clickedBubble.dataset.number
    );


    // =================================
    // CORRECT BUBBLE
    // =================================

    if (clickedNumber === targetNumber) {

        clickedBubble.classList.add("correct");

        // Update score

        updateScore();

        // Remove bubble

        setTimeout(function () {

            clickedBubble.remove();

        }, 220);

        // Generate new hit number

        generateHitNumber();

    }


    // =================================
    // WRONG BUBBLE
    // =================================

    else {

        clickedBubble.classList.remove("wrong");

        // Restart animation

        void clickedBubble.offsetWidth;

        clickedBubble.classList.add("wrong");

    }

});


// =====================================
// START GAME
// =====================================

function startGame() {

    // Reset game variables

    score = 0;

    time = 60;

    gameRunning = true;

    // Reset display

    scoreDisplay.textContent = score;

    timerDisplay.textContent = time;

    timerDisplay.style.color = "#ffbd59";

    // Hide game over screen

    gameOverScreen.classList.remove("show");

    // Generate new hit number

    generateHitNumber();

    // Generate bubbles

    generateBubbles();

    // Start timer

    startTimer();

}


// =====================================
// RESTART BUTTON
// =====================================

restartButton.addEventListener("click", function () {

    startGame();

});


// =====================================
// RESPONSIVE RESIZE
// =====================================

let resizeTimeout = null;

window.addEventListener("resize", function () {

    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(function () {

        if (gameRunning) {

            generateBubbles();

        }

    }, 250);

});


// =====================================
// INITIALIZE
// =====================================

startGame();
