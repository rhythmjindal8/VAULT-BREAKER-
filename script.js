// GENERATE CODE
let digits="0123456789"
let secretCode=""

while(secretCode.length<4){
let d=digits[Math.floor(Math.random()*10)]
if(!secretCode.includes(d)) secretCode+=d
}

let attempts=5

function showRules(){
titleScreen.style.display="none"
rulesScreen.style.display="block"
}

function startGame(){
rulesScreen.style.display="none"
gameScreen.style.display="block"
}

function checkGuess(){

let guess=guessInput.value

// VALIDATION
if(guess.length!==4 || isNaN(guess)){
alert("Enter 4 digits")
return
}

if(new Set(guess).size!==4){
alert("No duplicate digits")
return
}

// WIN
if(guess===secretCode){
gameScreen.style.display="none"
winScreen.style.display="block"
return
}

// HISTORY
let board = document.getElementById("board")
let row="<div class='row'>"

for(let i=0;i<4;i++){
row+=`<span class="box">${guess[i]}</span>`
}

for(let i=0;i<4;i++){
if(guess[i]===secretCode[i]){
row+=`<span class="box green"></span>`
}
else if(secretCode.includes(guess[i])){
row+=`<span class="box yellow"></span>`
}
else{
row+=`<span class="box grey"></span>`
}
}

row+="</div>"
board.innerHTML += row

attempts--

// LOSE
if(attempts===0){
gameScreen.style.display="none"
loseScreen.style.display="block"
correctCode.innerHTML="Code was: "+secretCode
return
}

guessInput.value=""
}