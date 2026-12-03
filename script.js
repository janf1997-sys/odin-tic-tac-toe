const gameboard = (() => {
  const board = ['', '', '', '', '', '', '', '', ''];

  const getBoard = () => [...board];
  const resetBoard = () => board.fill('');
  const fillBoard = (index, marker) => {
    if (index >= 0 && index < board.length && board[index] === '') {
      board[index] = marker;
      return true;
    }
    return false;
  };

  return { getBoard, resetBoard, fillBoard };
})();

function createPlayer(user, marker) {
  return { user, marker };
}

const gameFlow = (() => {
  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  let players = [];
  let activePlayerIndex = 0;
  let isGameOver = false;

  const startGame = (player1, player2) => {
    players = [createPlayer(player1, 'X'), createPlayer(player2, 'O')];
    activePlayerIndex = 0;
    isGameOver = false;
    gameboard.resetBoard();
    console.log(`${getActivePlayer().user} it's your turn`);
  };

  const checkWin = () => {
    const board = gameboard.getBoard();

    return winningCombinations.some(([a, b, c]) => {
      return board[a] !== '' && board[a] === board[b] && board[b] === board[c];
    });
  };

  const getActivePlayer = () => players[activePlayerIndex];

  const switchTurn = () => {
    activePlayerIndex = activePlayerIndex === 0 ? 1 : 0;
    console.log(`${getActivePlayer().user} it's your turn`);
  };

  const playRound = index => {
    console.log(isGameOver);
    if (isGameOver) {
      return;
    }
    const currentMarker = getActivePlayer().marker;
    const isValidMove = gameboard.fillBoard(index, currentMarker);

    if (isValidMove) {
      let stat = checkWin();
      if (stat === true) {
        isGameOver = true;
        return 'win';
      } else if (!gameboard.getBoard().includes('')) {
        isGameOver = true;

        return 'tie';
      } else {
        switchTurn();
        return 'ongoing';
      }
    }
  };

  return { startGame, getActivePlayer, playRound };
})();

const displayController = (() => {
  const startButton = document.querySelector('#start');
  const p1Input = document.querySelector('#player-1-input');
  const p1Button = document.querySelector('#player-1-submit');
  const p2Input = document.querySelector('#player-2-input');
  const p2Button = document.querySelector('#player-2-submit');
  const playField = document.querySelector('.game');
  const p1NameDisplay = document.querySelector('.player-1 .player-name');
  const p2NameDisplay = document.querySelector('.player-2 .player-name');
  const p1Setup = document.querySelector('.player-1 .player-setup');
  const p2Setup = document.querySelector('.player-2 .player-setup');
  const gameDisplay = document.querySelector('.display-box');
  const cells = document.querySelectorAll('.game div');

  let p1Name = 'Player 1';
  let p2Name = 'Player 2';

  const updateScreen = () => {
    const board = gameboard.getBoard();
    cells.forEach((cell, index) => {
      cell.textContent = board[index];
    });

    const activePlayer = gameFlow.getActivePlayer();
    if (activePlayer) {
      gameDisplay.textContent = `${activePlayer.user} it's your turn.`;
    }
  };

  p1Button.addEventListener('click', () => {
    p1Name = p1Input.value.trim() || 'Player 1';
    p1NameDisplay.textContent = p1Name;
    p1Setup.classList.add('hidden');
  });

  p2Button.addEventListener('click', () => {
    p2Name = p2Input.value.trim() || 'Player 2';
    p2NameDisplay.textContent = p2Name;
    p2Setup.classList.add('hidden');
  });

  startButton.addEventListener('click', () => {
    gameFlow.startGame(p1Name, p2Name);
    updateScreen();
    startButton.classList.add('hidden');
  });

  playField.addEventListener('click', e => {
    const index = e.target.dataset.field;
    if (index === undefined) {
      return;
    }
    const result = gameFlow.playRound(Number(index));
    updateScreen();

    if (result === 'win') {
      const winner = gameFlow.getActivePlayer();
      gameDisplay.textContent = `${winner.user} has won!`;
      startButton.classList.remove('hidden');
    } else if (result === 'tie') {
      gameDisplay.textContent = "It's a tie!";
      startButton.classList.remove('hidden');
    } else if (result === 'ongoing') {
      const nextPlayer = gameFlow.getActivePlayer();
      gameDisplay.textContent = `${nextPlayer.user} it's your turn`;
    }
  });
})();
