let correctanswer = 0;
let started = false;
let level = 0;

const h1 = document.querySelector("h1");
const questionText = document.getElementById("question-text");
const btn = document.getElementById("show");
const questionScreen = document.getElementById("question-screen");
const gameScreen = document.getElementById("game-screen");
const houses = document.querySelectorAll('.house-box');

document.addEventListener("keypress", () => {
    if (!started) {
        started = true;
        levelUp();
    }
});


houses.forEach(house => {
    house.addEventListener("click", () => {
        let userans = Number(house.getAttribute("id"));
        checkAnswer(userans);
    });
});


btn.addEventListener("click", showHouses);


function levelUp() {
    level++;
    gameScreen.classList.add("hidden");
    questionScreen.classList.remove("hidden");
    generateQuestion();
}

function generateQuestion() {
    h1.innerText = `Game Started: Level ${level}`;
    let max = level * 5;
    let num1 = Math.floor(Math.random() * max) + 1;
    let num2 = Math.floor(Math.random() * max) + 1;
    questionText.innerText = `What is ${num1} + ${num2}?`;
    correctanswer = ((num1 + num2) % 4) + 1; 
}

function showHouses() {
    questionScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
}

function checkAnswer(choice) {
    if (choice === correctanswer) {
        levelUp();
    } else {
        alert("Answer is wrong. Refresh to try again.");
    }
}
