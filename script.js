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
    if (isGameOver) {
      return;
    }
    const currentMarker = getActivePlayer().marker;
    const isValidMove = gameboard.fillBoard(index, currentMarker);

    if (isValidMove) {
      let stat = checkWin();
      if (stat === true) {
        isGameOver = true;
        console.log(
          `Congratulations ${getActivePlayer().user} you have won the game!`,
        );
      } else if (!gameboard.getBoard().includes('')) {
        isGameOver = true;
        console.log("It's a tie!");
      } else {
        switchTurn();
      }
    }
  };

  return { startGame, getActivePlayer, playRound };
})();
