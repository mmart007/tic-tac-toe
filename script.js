const GameBoard = (function () {
  const buildGrid = () => {
    const grid = [];
    for (let i = 0; i < 3; i++) {
      grid[i] = [];
      for (let j = 0; j < 3; j++) {
        grid[i].push(space());
      }
    }
    return grid;
  };

  function space() {
    let occupiedBy = '';

    const markSpace = (player) => {
      occupiedBy = player.getSymbol();
    };

    const getSpaceOccupant = () => occupiedBy;
    
    return {markSpace, getSpaceOccupant};
  }
  
  let board = buildGrid();

  const placeMark = (row, col, currentPlayer) => {
    const selectedSpace = board[row][col];
    if (selectedSpace.getSpaceOccupant() === '') {
      selectedSpace.markSpace(currentPlayer);
      return true;
    }
    return false;
  };

  const boardWithOccupants = () =>
    board.map((row) => row.map((cell) => cell.getSpaceOccupant()));

  const resetBoard = () => {
    board = buildGrid();
  };

  return {
    placeMark,
    boardWithOccupants,
    resetBoard,
  };
})();

function createPlayer(defaultName, symbol) {
  let name = defaultName;

  const getName = () => name;
  const getSymbol = () => symbol;
  const setName = (newName) => {
    name = newName?.trim() || defaultName;
  };

  return {
    getName,
    getSymbol,
    setName,
  };
}

const Game = (function () {
  const board = GameBoard;
  const players = [
    createPlayer('Player 1', 'X'),
    createPlayer('Player 2', 'O'),
  ];
  let winner = null;
  let currentPlayer = players[0];
  let movesPlayed = 0;

  const checkWinner = () => {
    const markers = board.boardWithOccupants();
    const lines = [
      markers[0],
      markers[1],
      markers[2],
      [markers[0][0], markers[1][0], markers[2][0]],
      [markers[0][1], markers[1][1], markers[2][1]],
      [markers[0][2], markers[1][2], markers[2][2]],
      [markers[0][0], markers[1][1], markers[2][2]],
      [markers[0][2], markers[1][1], markers[2][0]],
    ];

    for (const line of lines) {
      if (line.every((cell) => cell === players[0].getSymbol())) return players[0].getName();
      if (line.every((cell) => cell === players[1].getSymbol())) return players[1].getName();
    }
    return null;
  };

    const playRound = (selectedRow, selectedColumn) => {
          if (winner) {
            return;
          }
          if (board.placeMark(selectedRow, selectedColumn, currentPlayer)) {
            movesPlayed++;
            const winningPlayer = checkWinner();
            winner = winningPlayer? `${winningPlayer} wins`: null;

          if (!winner && movesPlayed < 9) {
            currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
        }
          if (!winner && movesPlayed === 9) {
            winner = "It's a tie!";
          }
      }
    }

    const resetGame = () => {
      board.resetBoard();
      currentPlayer = players[0];
      winner = null;
      movesPlayed = 0;
    }

    const setPlayerNames = (name1, name2) => {
          players[0].setName(name1);
          players[1].setName(name2);
          resetGame();
    }
 
  return {
    boardWithOccupants: board.boardWithOccupants,
    getCurrentPlayer: () => currentPlayer, 
    getWinner: () => winner,
    playRound,
    resetGame,
    setPlayerNames
  }
})();

const ScreenDisplay = (function () {
  const game = Game;
  const playerTurnDiv = document.querySelector(".turn");
  const boardDiv = document.querySelector(".board");
  const resultDiv = document.querySelector('.result');
  const resetButton = document.querySelector('.reset');
  const changePlayers = document.querySelector('.change-players');

  const playerModal = document.getElementById('players-dialog');
  const player1Input = document.getElementById('name1');
  const player2Input = document.getElementById('name2');
  const submitButton = document.getElementById('submitBtn');

  const updateScreen = () => {
    boardDiv.textContent='';
    const board = game.boardWithOccupants(); //current board
    const currentPlayer = game.getCurrentPlayer();   
    const winner = game.getWinner();
    
    //Render current player
    playerTurnDiv.textContent = `It is ${currentPlayer.getName()}'s turn`;

      // Render board squares
    board.forEach((row, rowIndex) => {
      row.forEach((cell, colIndex) => { 
        const spaceDiv = document.createElement('div');
        spaceDiv.className='space';
        spaceDiv.dataset.row = rowIndex;
        spaceDiv.dataset.column = colIndex;
        spaceDiv.textContent = cell;
        boardDiv.appendChild(spaceDiv)
      });
    });
    resultDiv.textContent = winner ? winner : '';
  }

  const handlePlayerSubmit = (event) => {
    if (event) event.preventDefault();
    game.setPlayerNames(player1Input.value, player2Input.value);
    playerModal.style.display = 'none';
    updateScreen();
  };

  playerModal.style.display = 'block';
  updateScreen();

  submitButton.addEventListener('click', handlePlayerSubmit);
  
  boardDiv.addEventListener('click', (event) => {
          if (!event.target.classList.contains('space')) return;
          const rowIndex = parseInt(event.target.dataset.row);
          const colIndex = parseInt(event.target.dataset.column);
          game.playRound(rowIndex, colIndex);
          updateScreen();
        });

  resetButton.addEventListener('click', () => {
    game.resetGame();
    updateScreen();
  })

  changePlayers.addEventListener('click', () => {
    playerModal.style.display = 'block';
  });
})();
