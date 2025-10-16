let gameSeq = [];
let userSeq = [];
let btns = ["yellow", "red", "purple", "green"]

let started = false;
let level = 0;

let highScore = localStorage.getItem("highScore") || 0;
function showHighScore(){
    document.querySelector("h3").innerText = `Highest Score : ${highScore}`;
}
showHighScore();

let h2 =  document.querySelector("h2");


document.addEventListener("keypress", function(){
    if(started == false){
    console.log("game started");
    started = true;

    levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("gameFlash");
    setTimeout(function(){
        btn.classList.remove("gameFlash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash");
    },250);
}
 

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    //ramdom btn choose
    let randIdx = Math.floor(Math.random() * 3);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx){
   // console.log("curr level : ", level);

   if( userSeq[idx] === gameSeq[idx]){
    if (userSeq.length == gameSeq.length) {
        setTimeout( levelUp,1000);
    }
   } else {
    h2.innerHTML = `Game over! Your score is :<b> ${level} </b> <br>Press any key to start`;
    document.querySelector("body").style.backgroundColor ="red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor ="white";
    },150);

    //highScore.push(level);
    //console.log(`Highest score is : ${highScore}`);
    if(level > highScore){
        highScore = level;

        localStorage.setItem("highScore" ,highScore); 
        }
        
    showHighScore();

    reset();
   }
}

function btnPress(){
    //console.log(this);
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;

}

function resetHighScore(){
    localStorage.setItem("highScore", 0);
    highScore = 0;

    document.querySelector("h3").innerText = `Highest Score : ${highScore} `;
    alert("High Score Reset Successfully");
}

