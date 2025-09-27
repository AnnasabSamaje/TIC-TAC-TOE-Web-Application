const board = document.getElementById('board');
const status = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const xWinsEl = document.getElementById('xWins');
const oWinsEl = document.getElementById('oWins');
const drawsEl = document.getElementById('draws');
const modeRadios = document.querySelectorAll('input[name="mode"]');

let cells = [];
let currentPlayer = 'X';
let gameActive = true;
let mode = 'player';
let stats = { X: 0, O: 0, draw: 0 };

function createBoard() {
  board.innerHTML = '';
  cells = Array(9).fill(null);
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleClick);
    board.appendChild(cell);
  }
  status.textContent = `Player ${currentPlayer}'s turn`;
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (!gameActive || cells[index]) return;

  cells[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWin(currentPlayer)) {
    status.textContent = `Player ${currentPlayer} wins!`;
    stats[currentPlayer]++;
    updateStats();
    gameActive = false;
  } else if (cells.every(cell => cell)) {
    status.textContent = "It's a draw!";
    stats.draw++;
    updateStats();
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = `Player ${currentPlayer}'s turn`;
    if (mode === 'computer' && currentPlayer === 'O') {
      setTimeout(computerMove, 500);
    }
  }
}

function computerMove() {
  let emptyIndices = cells.map((val, idx) => val ? null : idx).filter(i => i !== null);
  let move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  const cell = board.querySelector(`[data-index="${move}"]`);
  handleClick({ target: cell });
}

function checkWin(player) {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return winPatterns.some(pattern =>
    pattern.every(i => cells[i] === player)
  );
}

function updateStats() {
  xWinsEl.textContent = stats.X;
  oWinsEl.textContent = stats.O;
  drawsEl.textContent = stats.draw;
}

resetBtn.addEventListener('click', () => {
  currentPlayer = 'X';
  gameActive = true;
  createBoard();
});

modeRadios.forEach(radio => {
  radio.addEventListener('change', e => {
    mode = e.target.value;
    resetBtn.click();
  });
});

createBoard();