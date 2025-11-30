const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");

// Player Names
let currentPlayer = "K";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winningPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

// Handle click
cells.forEach(cell => {
    cell.addEventListener("click", () => {
        const index = cell.getAttribute("data-index");

        if (board[index] !== "" || !gameActive) return;

        board[index] = currentPlayer;
        cell.textContent = currentPlayer;

        checkWinner();
        switchPlayer();
    });
});

function switchPlayer() {
    if (!gameActive) return;
    currentPlayer = (currentPlayer === "K") ? "A" : "K";
    statusText.textContent = `${currentPlayer}'s Turn`;
}

function checkWinner() {
    for (let pattern of winningPatterns) {
        const [a, b, c] = pattern;

        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            statusText.textContent = `${board[a]} Wins! 🎉`;
            gameActive = false;
            return;
        }
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
    }
}

resetBtn.addEventListener("click", () => {
    currentPlayer = "K";
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    statusText.textContent = "K's Turn";
    cells.forEach(cell => cell.textContent = "");
});
