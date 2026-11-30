function game () {
    //1. Create the board and gather players
    const gameBoard = createBoard();
    const players = player();

    // 2. Print the initial empty board
//    gameBoard.printBoard();

    // 3. Create function to check for a winner
    let winner = 'No one';
    const checkWinner = () => {
    const markers = gameBoard.boardWithOccupants();
    const lines = [
        markers[0],
        markers[1],
        markers[2],
        [markers[0][0], markers[1][0], markers[2][0]],
        [markers[0][1], markers[1][1], markers[2][1]],
        [markers[0][2], markers[1][2], markers[2][2]],
        [markers[0][0], markers[1][1], markers[2][2]],
        [markers[0][2], markers[1][1], markers[2][0]]
        ];
    
        for (const line of lines) {
        if (line.every((cell) => cell === 'X')) winner = 'X';
        if (line.every((cell) => cell === 'O')) winner = 'O';
        }
    }

    // 4. Select a player and mark a space on the board while there is no winner
    let currentPlayer = players[0];
    let round = 1;
    
    do {
        const randRow=Math.floor(Math.random()*3);
        const randCol=Math.floor(Math.random()*3);
        if(gameBoard.placeMark(randRow, randCol, currentPlayer)){
            round++;
            currentPlayer = currentPlayer === players[0]? players[1]: players[0];
        }

    // 5. Print the updated board
//        gameBoard.printBoard();

    // 6. Check if there is a winner
        checkWinner();
    } while (winner==='No one' && round <=9);

    gameBoard.printBoard();
    console.log(`${winner} wins`)
}

function player () {
    const players = [
    {name: 'player 1',
    symbol: 'X',
    },
    {
    name: 'player2',
    symbol: 'O',
    }]


    return players;
};

function createBoard()  {
    let board = [];
    
    for(let i = 0; i<3; i++){
        board[i]=[];
        for(let j = 0; j<3; j++){
            board[i].push(space());
        }
    }

    const placeMark = (row, col, currentPlayer) => {
    const selectedSpace = board[row][col];
    if (selectedSpace.getSpaceOccupant() === '') {
      selectedSpace.markSpace(currentPlayer);
      return true; // Move succeeded
    } else {
      return false; // Move failed
    }
  };

    const boardWithOccupants = () => board.map((row) =>
      row.map((space) => space.getSpaceOccupant()));

    const printBoard = () => console.log(boardWithOccupants());    
    return{
        board, 
        printBoard,
        boardWithOccupants,
        placeMark
    }
};

function space() {
    let occupiedBy = '';
    const markSpace = (player) => {
        occupiedBy = player.symbol;
    }

    const getSpaceOccupant = () => occupiedBy;

return {
        markSpace, 
        getSpaceOccupant
    };
}


game();
game();

/* 
Steps to creating the game:

1. construct a board (board object)
    - use a dual loop to create the grid
2. find 2 players and identify them by name and symbol (player)
3. allocate a first player (game)
4. allow the player to place their symbol on an empty space and store it on the board (board)
5. check if there is a winner (board?)
6. switch player (player)
7. repeat 4 and 5 until there is a winner
8. offer to play again - clear the board if yes
9. reset the game


*/