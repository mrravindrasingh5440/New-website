<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>B - Bubble Hit Game | 100 Levels</title>

  <link rel="stylesheet" href="style.css">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
</head>

<body>

  <main id="main">

    <section id="display">

      <header id="header">

        <div class="brand">
          <div class="brand-logo">
            <span>B</span>
          </div>

          <div class="brand-info">
            <h1>BUBBLE HIT</h1>
            <p>NUMBER CHALLENGE</p>
          </div>
        </div>

        <div class="target-nav">

          <div class="target-info">
            <span class="target-label">FIND NUMBER</span>

            <div id="targetNumber">0</div>
          </div>

        </div>

        <div class="stats">

          <div class="stat-card level-card">
            <div class="stat-top">
              <span class="stat-label">LEVEL</span>
              <span class="stat-icon">◆</span>
            </div>

            <div id="levelval">1</div>
            <small id="difficulty">EASY</small>
          </div>

          <div class="stat-card timer-card">
            <div class="stat-top">
              <span class="stat-label">TIME</span>
              <span class="stat-icon">◷</span>
            </div>

            <div id="timer">60</div>
          </div>

          <div class="stat-card score-card">
            <div class="stat-top">
              <span class="stat-label">SCORE</span>
              <span class="stat-icon">✦</span>
            </div>

            <div id="score">0</div>
          </div>

        </div>

      </header>

      <div class="progress-wrap">

        <div class="progress-track">
          <div id="progressbar"></div>
        </div>

        <span id="progressText">
          Level 1 / 100
        </span>

      </div>

      <div id="gamedisplay"
           aria-label="Bubble playing area">
      </div>

      <div id="displayhied">

        <div class="gameover-card">

          <div class="gameover-icon" id="resultIcon">
            🏆
          </div>

          <h2 id="resultTitle">
            LEVEL COMPLETE!
          </h2>

          <p id="resultMessage">
            Great job! Ready for the next challenge?
          </p>

          <div class="result-stats">
            <span>Score</span>
            <strong id="finalscore">0</strong>
          </div>

          <div class="result-stats">
            <span>Level reached</span>
            <strong id="finallevel">1</strong>
          </div>

          <div class="result-stats">
            <span>Hits completed</span>
            <strong id="finalhits">10/10</strong>
          </div>

          <button id="nextLevel" class="primary-button">
            NEXT LEVEL →
          </button>

          <button id="restart" class="secondary-button">
            ↻ RETRY LEVEL
          </button>

        </div>

      </div>

      <footer id="footer">

        <span class="footer-line"></span>

        <p>
          Created by <strong>Ravindra Singh</strong>
        </p>

        <span class="footer-line"></span>

      </footer>

    </section>

  </main>

  <script src="script.js"></script>

</body>
</html>
