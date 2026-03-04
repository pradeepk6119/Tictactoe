let turn = "X";
let isgameover = false;

// Audio elements (Keep these in your folder if you want sound)
let audioTurn = new Audio("ting.mp3");
let gameoverAudio = new Audio("gameover.mp3"); 

// Function to change the turn
const changeTurn = () => {
    return turn === "X" ? "O" : "X";
}

// Function to check for a win
const checkWin = () => {
    let boxtexts = document.getElementsByClassName('boxtext');
    let boxes = document.getElementsByClassName('box');
    
    // Only storing the grid indices, no more fragile vw math!
    let wins = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6]             // Diagonals
    ];

    wins.forEach(e => {
        if ((boxtexts[e[0]].innerText === boxtexts[e[1]].innerText) && 
            (boxtexts[e[2]].innerText === boxtexts[e[1]].innerText) && 
            (boxtexts[e[0]].innerText !== "")) {
            
            let winner = boxtexts[e[0]].innerText;
            let winnerClass = winner === 'X' ? 'highlight-x' : 'highlight-o';
            
            document.querySelector('.info').innerHTML = `<span class="${winnerClass}">${winner}</span> Wins!`;
            isgameover = true;
            
            // Highlight the winning boxes
            boxes[e[0]].classList.add('win');
            boxes[e[1]].classList.add('win');
            boxes[e[2]].classList.add('win');
            
            // Optional: Play game over sound
            // gameoverAudio.play();
        }
    });
    
    // Check for tie
    let isTie = true;
    Array.from(boxtexts).forEach(box => {
        if(box.innerText === "") isTie = false;
    });
    
    if(isTie && !isgameover) {
        document.querySelector('.info').innerText = "It's a Tie!";
        isgameover = true;
    }
}

// Game Logic
let boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach(element => {
    let boxtext = element.querySelector('.boxtext');
    element.addEventListener('click', () => {
        if (boxtext.innerText === '' && !isgameover) {
            boxtext.innerText = turn;
            
            // Color X and O differently
            boxtext.style.color = turn === "X" ? "#00d2ff" : "#ff007a";
            
            turn = changeTurn();
            // audioTurn.play(); // Uncomment if you have the audio file
            checkWin();
            
            if (!isgameover) {
                let nextTurnClass = turn === 'X' ? 'highlight-x' : 'highlight-o';
                document.querySelector(".info").innerHTML = `Turn for <span class="${nextTurnClass}">${turn}</span>`;
            }
        }
    });
});

// Reset logic
document.getElementById('reset').addEventListener('click', () => {
    let boxtexts = document.querySelectorAll('.boxtext');
    let boxes = document.querySelectorAll('.box');
    
    Array.from(boxtexts).forEach(element => {
        element.innerText = "";
    });
    
    // Remove winning highlights
    Array.from(boxes).forEach(box => {
        box.classList.remove('win');
    });

    turn = "X";
    isgameover = false;
    document.querySelector(".info").innerHTML = `Turn for <span class="highlight-x">X</span>`;
});