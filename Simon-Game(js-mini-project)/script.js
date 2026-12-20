let gameseq = [];
let userseq = [];
let btns = ["yellow" , "red" , "purple" , "green"];
let started = false;
let level = 0;
let h2 = document.querySelector("h2");
document.addEventListener("keypress" , function(){
    
    if(started == false){
        console.log("game is started");
        started = true;

        levelup();
    }
});

function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    } , 200);
}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    } , 200);
}
function levelup(){
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;

    //random button choose
    let randomidx = Math.floor(Math.random() *3);
    let randcol = btns[randomidx];
    let randbtn = document.querySelector(`.${randcol}`)
    gameseq.push(randcol);
    console.log(gameseq);
    gameflash(randbtn);
    
}

function checkans(idx){
    //console.log("current level : " , level);
    
    if(userseq[idx] === gameseq[idx]){
    
         if(userseq.length == gameseq.length){
            setTimeout(levelup , 1000);
         }
    }else{
        h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        reset();
    }
}
function btnpress(){
    let btn = this;
    userflash(btn);

    usercol = btn.getAttribute("id");
    userseq.push(usercol);

    checkans(userseq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click" , btnpress);
}

function reset(){
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
}
