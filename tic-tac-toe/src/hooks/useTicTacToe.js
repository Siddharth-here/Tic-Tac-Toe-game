import { useState } from 'react';

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

export const useTicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  // Helper function to check for a winner
  const checkWinner = (currentBoard) => {
    for (const [a, b, c] of WINNING_COMBINATIONS) {
      if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
        return { winner: currentBoard[a], line: [a, b, c] };
      }
    }
    return null;
  };

  const winInfo = checkWinner(board);
  const winner = winInfo?.winner || null;
  const winningLine = winInfo?.line || [];
  const isDraw = !winner && board.every((cell) => cell !== null);

  const handleClick = (index) => {
    // Prevent clicking if cell is occupied or game is over
    if (board[index] || winner || isDraw) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return {
    board,
    isXNext,
    winner,
    winningLine,
    isDraw,
    handleClick,
    resetGame
  };
};