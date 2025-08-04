let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let allBtn = document.querySelectorAll(".btn");

let startBtn = document.querySelector(".startbtn");
let started = false;
let level = 0;
let highScore = 0;
let h2 = document.querySelector("h2");
startBtn.addEventListener("click", function () {
    if (started == false) {
        started = true;
    }
    levelUp();
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}
function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}
function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level:${level}`;
    //random button choose
    let randIndex = Math.floor(Math.random() * 4);
    let randCol = btns[randIndex];
    let randBtn = document.querySelector(`.${randCol}`);

    gameSeq.push(randCol);
    gameFlash(randBtn);
}

function checkAns(idx) {

    if (userSeq[idx] == gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        if(highScore<level){
            highScore=level;
        }
        h2.innerHTML = `Game Over!! Your score was <b>${level}</b> <br> Highest Score is ${highScore} `;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "aliceblue";
        }, 450);
        reset();
    }
}

function btnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id")
    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
}

for (btn of allBtn) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}