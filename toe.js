document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('board');
    const cells = Array.from(document.querySelectorAll('.cell'));
    const currentPlayerSpan = document.getElementById('currentPlayer');
    const scoreXSpan = document.getElementById('scoreX');
    const scoreOSpan = document.getElementById('scoreO');
    const scoreDrawsSpan = document.getElementById('scoreDraws');
    const newGameBtn = document.getElementById('newGameBtn');
    const winnerModal = document.getElementById('winnerModal');
    const winnerMessage = document.getElementById('winnerMessage');
    const playAgainBtn = document.getElementById('playAgainBtn');

    let boardState = Array(9).fill(null);
    let currentPlayer = 'O';
    let scores = { X: 0, O: 0, draws: 0 };
    let gameActive = true;

    const winningCombinations = [
        [0,1,2], [3,4,5], [6,7,8], // rows
        [0,3,6], [1,4,7], [2,5,8], // columns
        [0,4,8], [2,4,6]           // diagonals
    ];

    function updateCurrentPlayerDisplay() {
        currentPlayerSpan.textContent = currentPlayer;
        if (currentPlayer === 'X') {
            currentPlayerSpan.style.color = '#e25a3d'; // red
        } else {
            currentPlayerSpan.style.color = '#3db4e2'; // blue
        }
    }

    function handleCellClick(e) {
        const index = e.target.getAttribute('data-index');
        if (!gameActive || boardState[index]) return;

        boardState[index] = currentPlayer;
        e.target.textContent = currentPlayer;
        e.target.classList.add(currentPlayer.toLowerCase());

        if (checkWin(currentPlayer)) {
            scores[currentPlayer]++;
            updateScores();
            showWinnerModal(`Player ${currentPlayer} Wins!`);
            gameActive = false;
            return;
        }

        if (boardState.every(cell => cell !== null)) {
            scores.draws++;
            updateScores();
            showWinnerModal('Draw!');
            gameActive = false;
            return;
        }

        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateCurrentPlayerDisplay();
    }

    function checkWin(player) {
        return winningCombinations.some(combination => {
            return combination.every(index => boardState[index] === player);
        });
    }

    function updateScores() {
        scoreXSpan.textContent = scores.X;
        scoreOSpan.textContent = scores.O;
        scoreDrawsSpan.textContent = scores.draws;
    }

    function showWinnerModal(message) {
        winnerMessage.textContent = message;
        winnerModal.classList.remove('hidden');
    }

    function hideWinnerModal() {
        winnerModal.classList.add('hidden');
    }

    function resetBoard() {
        boardState.fill(null);
        cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o');
        });
        gameActive = true;
        currentPlayer = 'O';
        updateCurrentPlayerDisplay();
        hideWinnerModal();
    }

    newGameBtn.addEventListener('click', () => {
        resetBoard();
    });

    playAgainBtn.addEventListener('click', () => {
        resetBoard();
    });

    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });

    // Initialize display
    updateCurrentPlayerDisplay();
    updateScores();
});
