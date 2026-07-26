
const grid = document.querySelector("#grid");
let score = 0;
const highScoreDisplay = document.querySelector("#high");
const scoreDisplay = document.querySelector("#score");
const timeDisplay = document.querySelector("#time");
let time = 30;
const game = document.querySelector("#game");
const playButton = document.querySelector("#play");
const difficulty = document.querySelector("#difficulty");
let moleSpeed=2000;
const difficultyDisplay=document.querySelector("#diffLevel")


//creation of grid
for (let i = 0; i < 9; i++) {
    let box = document.createElement("div");
    box.setAttribute("div-id", i);

    grid.append(box);
}
// random

function randomPosition() {
    let positon = Math.floor(Math.random() * 9);
    return positon;
}


let highscore = Number(localStorage.getItem("highScore")) || 0;
highScoreDisplay.textContent = `HIGH SCORE: ${highscore} `;

let preIndex = null;
function moveMole() {

    let boxes = grid.querySelectorAll("div");
    for (box of boxes) {
        box.textContent = "";
        box.classList.remove("hit");
    }

    let index = randomPosition();
    while (preIndex === index) {
        index = randomPosition()
    }

    let randomBox = document.querySelector(`[div-id="${index}"]`);
    randomBox.textContent = "🐹";
    preIndex = index;


}

let moleTimer;
let countTimer;


function moveTime() {
    time--;
    timeDisplay.textContent = `TIME: ${time} s`;

    if (time === 0) {
        clearInterval(moleTimer);
        clearInterval(countTimer);
        playButton.classList.remove("hide");
     playButton.textContent="PLAY AGAIN";
     difficulty.classList.remove("hide");

        if (score > highscore) {

            localStorage.setItem("highScore", score);
            highscore = score;
        }
        highScoreDisplay.textContent = `HIGH SCORE: ${highscore} `;
    }
}


function startGame() {
    time = 30;
    score = 0;
     playButton.classList.add("hide");
    difficulty.classList.add("hide");

    let count = 3;
    timeDisplay.textContent = `STARTING IN: ${count}`;

    const readyTimer=setInterval(()=>{
        count--;
        if(count>0)
        {
             timeDisplay.textContent = `STARTING IN: ${count}`;

        }
        else
        {
            clearInterval(readyTimer);
            timeDisplay.textContent = `TIME: ${time} S`;
            
            // Start actual gameplay
            moleTimer = setInterval(moveMole, moleSpeed);
            countTimer = setInterval(moveTime, 1000);
            moveMole();
        }
    },1000)
   
   
}

const difficultyNode=document.querySelectorAll("#difficulty li");
for(let difficulty of difficultyNode)
{
   
    difficulty.addEventListener("click",(e)=>{
        for(let x of difficultyNode){
            x.classList.remove("selected");
        }
     if(e.target.id==="easy")
     {
        e.target.classList.add("selected");
        moleSpeed=2000;
     }
     else if(e.target.id==="medium")
     {
        e.target.classList.add("selected");
        moleSpeed=1500;
     }
     else
        
     {
        e.target.classList.add("selected");
        moleSpeed=800;
     }
     difficultyDisplay.textContent=`Difficulty: ${e.target.id}`;
    })
     

}
grid.addEventListener("click", (e) => {
    if (e.target.textContent === "🐹" && time > 0) {
        score += 10;
        e.target.classList.add("hit");
        e.target.textContent = "";
        scoreDisplay.textContent = `Score: ${score}`;

    }
})


playButton.addEventListener("click", () => {
    game.classList.remove("hide");
    startGame();
})
