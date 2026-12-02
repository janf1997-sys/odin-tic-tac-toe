const gameboard = (() => {
  const board = ['', '', '', '', '', '', '', '', ''];

  const getBoard = () => [...board];
})();

function createPlayer(name, marker) {
  return { name, marker };
}

const gameFlow = (() => {})();
