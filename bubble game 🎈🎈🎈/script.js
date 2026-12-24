

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html,
body {
    width: 100%;
    height: 100%;
}

body {
    font-family: "Outfit", sans-serif;
    background: #080d18;
    color: #ffffff;
    overflow: hidden;
}

#main {
    width: 100%;
    height: 100dvh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 12px;
}

/* DISPLAY */
#display {
    width: 100%;
    max-width: 1250px;
    height: 100%;
    background: #101a2b;
    border: 1px solid #26364e;
    border-radius: 24px;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
    box-shadow: 0 20px 80px rgba(0, 0, 0, 0.4);
}
/* HEADER */

#header {
    width: 100%;
    padding: 20px 25px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 25px;
    background: #142136;
    border-bottom: 1px solid #293a53;
    z-index: 5;
}

/* BRAND*/

.brand {
    display: flex;
    align-items: center;
    gap: 15px;
    flex-shrink: 0;
}

.brand-logo {
    width: 65px;
    height: 65px;
    border-radius: 19px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(
        145deg,
        #45f4c5,
        #00a98b
    );

    border: 2px solid #76ffe0;
    box-shadow:
        0 0 20px rgba(54, 224, 181, 0.25),
        inset 0 0 12px rgba(255, 255, 255, 0.15);
    animation: logoPulse 3s ease-in-out infinite;
}

.brand-logo span {
    font-size: 36px;
    font-weight: 900;
    color: #06251d;
}

.brand-info h1 {
    font-size: 25px;
    font-weight: 900;
    letter-spacing: 1.5px;
}

.brand-info p {
    margin-top: 5px;
    font-size: 10px;
    font-weight: 700;
    color: #8ea4c2;
    letter-spacing: 3px;
}

/*STATS CARDS*/

.stats {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    flex: 1;
    max-width: 650px;
}

.stat-card {
    flex: 1;

    min-width: 115px;
    height: 90px;
    padding: 12px 15px;
    border-radius: 17px;
    background: #0b1423;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    overflow: hidden;
    transition:
        transform 0.25s ease,
        box-shadow 0.25s ease;
}

.stat-card:hover {
    transform: translateY(-4px);
}

/* Colorful outlines */

.hit-card {
    border: 1.5px solid #35e9bd;
    box-shadow:
        0 0 12px rgba(53, 233, 189, 0.08),
        inset 0 0 12px rgba(53, 233, 189, 0.04);
}

.timer-card {
    border: 1.5px solid #ffbd59;
    box-shadow:
        0 0 12px rgba(255, 189, 89, 0.08),
        inset 0 0 12px rgba(255, 189, 89, 0.04);
}

.score-card {
    border: 1.5px solid #7c9dff;
    box-shadow:
        0 0 12px rgba(124, 157, 255, 0.08),
        inset 0 0 12px rgba(124, 157, 255, 0.04);
}

/* Stat top row */

.stat-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.stat-label {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 2px;
}

.hit-card .stat-label {
    color: #35e9bd;
}

.timer-card .stat-label {
    color: #ffbd59;
}

.score-card .stat-label {
    color: #7c9dff;
}

.stat-icon {
    font-size: 20px;
    font-weight: 700;
}

.hit-card .stat-icon {
    color: #35e9bd;
}

.timer-card .stat-icon {
    color: #ffbd59;
}

.score-card .stat-icon {
    color: #7c9dff;
}

/* Stat values */

.stat-card > div:last-child {
    font-size: 34px;
    font-weight: 900;
    line-height: 1;
    transition: transform 0.2s ease;
}

.hit-card > div:last-child {
    color: #35e9bd;
}

.timer-card > div:last-child {
    color: #ffbd59;
}

.score-card > div:last-child {
    color: #7c9dff;
}

/* GAME AREA */

#gamedisplay {
    flex: 1;
    min-height: 0;
    width: 100%;
    padding: 15px;
    display: flex;
    flex-wrap: wrap;
    align-content: flex-start;
    justify-content: center;
    gap: 10px;
    overflow-y: auto;
    overflow-x: hidden;
    background:
        radial-gradient(
            circle at 50% 0%,
            rgba(47, 80, 130, 0.2),
            transparent 60%
        ),
        #0b1422;
}

#gamedisplay::-webkit-scrollbar {
    width: 6px;
}

#gamedisplay::-webkit-scrollbar-track {
    background: transparent;
}

#gamedisplay::-webkit-scrollbar-thumb {
    background: #344862;
    border-radius: 10px;
}
/*BUBBLES*/

.bubble {
    flex: 0 0 52px;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 18px;
    font-weight: 800;
    color: #eaf5ff;
    background: radial-gradient(
        circle at 35% 30%,
        #3b587e,
        #263d5c 60%,
        #18283f
    );

    border: 1px solid #58769b;
    box-shadow:
        inset 0 -4px 8px rgba(0, 0, 0, 0.2),
        0 4px 8px rgba(0, 0, 0, 0.2);

    cursor: pointer;
    user-select: none;
    position: relative;
    transition:
        transform 0.2s ease,
        border-color 0.2s ease,
        box-shadow 0.2s ease;
    animation: bubbleAppear 0.4s ease both;
}

/* Remove white shine box */

.bubble::before,
.bubble::after {
    content: none;
}

/* Hover */

.bubble:hover {
    transform: translateY(-3px) scale(1.06);
    border-color: #35e9bd;
    box-shadow:
        0 0 15px rgba(53, 233, 189, 0.15),
        inset 0 -4px 8px rgba(0, 0, 0, 0.2);
}

/* Correct Bubble */

.bubble.correct {
    background: radial-gradient(
        circle at 35% 30%,
        #67ffdb,
        #20cba4 60%,
        #07977a
    );

    color: #05261d;
    border-color: #8dffe5;
    box-shadow:
        0 0 20px rgba(53, 233, 189, 0.4);
    animation: bubblePop 0.25s ease forwards;
}

/* Wrong Bubble */

.bubble.wrong {
    border-color: #ff657c;
    box-shadow:
        0 0 12px rgba(255, 101, 124, 0.25);
    animation: wrongShake 0.3s ease;
}

/* FOOTER */

#footer {
    min-height: 43px;
    padding: 8px 15px;
    background: #111d30;
    border-top: 1px solid #293a53;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
}

#footer p {
    font-size: 11px;
    color: #8ea4c2;
    letter-spacing: 0.5px;
}

#footer strong {
    color: #35e9bd;
    font-weight: 800;
}

.footer-line {
    width: 35px;
    height: 1px;
    background: #3b506c;
}

/*GAME OVER*/
#displayhied {
    position: absolute;
    inset: 0;
    background: rgba(4, 9, 17, 0.85);
    backdrop-filter: blur(9px);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 10;
    padding: 20px;
}

#displayhied.show {
    display: flex;
    animation: overlayFade 0.3s ease;
}

.gameover-card {
    width: 100%;
    max-width: 370px;
    padding: 35px 25px;
    text-align: center;
    background: #152238;
    border: 1px solid #35e9bd;
    border-radius: 24px;
    box-shadow:
        0 0 35px rgba(53, 233, 189, 0.12),
        0 20px 60px rgba(0, 0, 0, 0.4);

    animation: cardAppear 0.4s ease;
}

.gameover-icon {
    font-size: 45px;
    margin-bottom: 12px;
    animation: logoPulse 2s ease-in-out infinite;
}

.gameover-card h2 {
    font-size: 28px;
    font-weight: 900;
    letter-spacing: 2px;
    color: #35e9bd;
}

.gameover-card p {
    margin-top: 12px;
    font-size: 13px;
    color: #9fb1cb;
}

#finalscore {
    margin: 18px 0;
    font-size: 48px;
    font-weight: 900;
    color: #ffffff;
}
/* Restart Button */

#restart {
    width: 100%;
    padding: 14px 20px;
    border: none;
    border-radius: 12px;
    background: linear-gradient(
        135deg,
        #45f4c5,
        #00b995
    );
    color: #06241e;
    font-family: inherit;
    font-size: 14px;
    font-weight: 900;
    letter-spacing: 1px;
    cursor: pointer;
    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;
}

#restart span {
    font-size: 20px;
    margin-right: 5px;
}

#restart:hover {
    transform: translateY(-2px);

    box-shadow:
        0 8px 25px rgba(53, 233, 189, 0.3);
}

#restart:active {
    transform: scale(0.97);
}

/* ANIMATIONS*/

@keyframes bubbleAppear {
    from {
        opacity: 0;
        transform: scale(0.4);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes bubblePop {
    to {
        opacity: 0;
        transform: scale(1.6);
    }
}

@keyframes wrongShake {
    0%, 100% {
        transform: translateX(0);
    }

    25% {
        transform: translateX(-5px);
    }

    50% {
        transform: translateX(5px);
    }

    75% {
        transform: translateX(-3px);
    }
}

@keyframes logoPulse {
    0%, 100% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.04);
    }
}

@keyframes overlayFade {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes cardAppear {
    from {
        opacity: 0;
        transform: scale(0.8);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

/*TABLET RESPONSIVE*/

@media (max-width: 900px) {

    #header {
        padding: 15px;
        gap: 15px;
    }

    .brand-logo {
        width: 55px;
        height: 55px;
    }

    .brand-logo span {
        font-size: 30px;
    }

    .brand-info h1 {
        font-size: 20px;
    }

    .stats {
        gap: 8px;
    }

    .stat-card {
        min-width: 90px;
        height: 78px;
        padding: 10px;
    }

    .stat-card > div:last-child {
        font-size: 28px;
    }

    .stat-label {
        font-size: 9px;
        letter-spacing: 1.5px;
    }

    .bubble {
        flex-basis: 46px;
        width: 46px;
        height: 46px;
        font-size: 16px;
    }

}

/* MOBILE RESPONSIVE */

@media (max-width: 600px) {
    #main {
        padding: 5px;
    }
    #display {
        border-radius: 14px;
    }

    #header {
        padding: 10px 8px;

        flex-direction: column;
        align-items: stretch;
        gap: 12px;
    }

    .brand {
        justify-content: center;
    }

    .brand-logo {
        width: 42px;
        height: 42px;
        border-radius: 12px;
    }

    .brand-logo span {
        font-size: 24px;
    }

    .brand-info h1 {
        font-size: 18px;
    }

    .brand-info p {
        font-size: 8px;
        letter-spacing: 2px;
    }

    .stats {
        width: 100%;
        max-width: none;
        gap: 8px;
    }
    .stat-card {
        flex: 1;
        min-width: 0;
        height: 75px;
        padding: 9px 10px;
        border-radius: 13px;
    }

    .stat-label {
        font-size: 9px;
        letter-spacing: 1px;
    }

    .stat-icon {
        font-size: 15px;
    }

    .stat-card > div:last-child {
        font-size: 27px;
    }

    #gamedisplay {
        padding: 8px;
        gap: 7px;
    }

    .bubble {
        flex-basis: 39px;
        width: 39px;
        height: 39px;
        font-size: 14px;
    }

    #footer {
        min-height: 35px;
        padding: 6px;
    }
    #footer p {
        font-size: 9px;
    }
    .footer-line {
        width: 20px;
    }
}

/*SMALL MOBILE*/

@media (max-width: 360px) {

    .brand-info h1 {
        font-size: 15px;
    }

    .brand-info p {
        font-size: 7px;
        letter-spacing: 1.5px;
    }

    .stat-card {
        height: 68px;
        padding: 7px;
    }

    .stat-label {
        font-size: 8px;
    }

    .stat-card > div:last-child {
        font-size: 23px;
    }

    .bubble {
        flex-basis: 34px;
        width: 34px;
        height: 34px;
        font-size: 12px;
    }

}

/* EXTRA LARGE SCREEN */

@media (min-width: 1400px) {
    #display {
        max-width: 1400px;
    }

    .bubble {
        flex-basis: 55px;
        width: 55px;
        height: 55px;
        font-size: 19px;
    }

    #gamedisplay {
        gap: 12px;
    }

}
