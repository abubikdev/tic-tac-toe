let cells = document.querySelectorAll(".cell");
let statusText = document.getElementById("status");

let player = "X";
let gameActive = true;

for (let i = 0; i < cells.length; i++) {
    cells[i].onclick = function () {
        play(i);
    };
}

function play(cellIndex) {
    if (cells[cellIndex].textContent !== "" || gameActive === false) {
        return;
    }
    cells[cellIndex].textContent = player;

    if (checkWinner() === true) {
        statusText.textContent = player + " vyhrává!";
        gameActive = false;
        return;
    }
    if (checkDraw() === true) {
        statusText.textContent = "Remíza";
        gameActive = false;
        return;
    }
    if (player === "X") {
        player = "O";
    } else {
        player = "X";
    }
    statusText.textContent = "Na řadě je: " + player;
}

function checkWinner() {
    for (let i = 0; i < 3; i++) {
        if (checkTiles(i * 3, i * 3 + 1, i * 3 + 2)) {
            return true;
        }
        if (checkTiles(i, i + 3, i + 6)) {
            return true;
        }
    }
    if (checkTiles(0, 4, 8)) {
        return true;
    }
    return checkTiles(2, 4, 6);
}

function checkTiles(a, b, c) {
    if (cells[a].textContent === player && cells[b].textContent === player && cells[c].textContent === player) {
        cells[a].classList.add("winner");
        cells[b].classList.add("winner");
        cells[c].classList.add("winner");
        return true;
    }
    return false;
}

function checkDraw() {
    for (let i = 0; i < cells.length; i++) {
        if (cells[i].textContent === "") {
            return false;
        }
    }
    return true;
}

function restartGame() {
    window.location.reload();
}