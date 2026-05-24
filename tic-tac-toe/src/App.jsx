import React from 'react';
import { Board } from './components/Board.jsx';
import { useTicTacToe } from './hooks/useTicTacToe.js';

function App() {
  const { board, isXNext, winner, winningLine, isDraw, handleClick, resetGame } = useTicTacToe();

  // Determine the status banner message
  let statusMessage;
  let statusColor = "text-slate-600 dark:text-slate-300";

  if (winner) {
    statusMessage = `Winner: ${winner}! 🎉`;
    statusColor = winner === 'X' ? 'text-blue-500 font-extrabold scale-105' : 'text-rose-500 font-extrabold scale-105';
  } else if (isDraw) {
    statusMessage = "It's a Draw! 🤝";
    statusColor = "text-amber-500 font-semibold";
  } else {
    statusMessage = `Next Turn: ${isXNext ? 'X' : 'O'}`;
    statusColor = isXNext ? 'text-blue-500' : 'text-rose-500';
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 transition-colors duration-300">
      <div className="max-w-md w-full flex flex-col items-center space-y-6">
        
        {/* Header Block */}
        <div className="text-center">
          <h1 className="text-4xl font-black tracking-tight text-slate-800 dark:text-white mb-2">
            Tic-Tac-Toe
          </h1>
          <p className="text-sm text-slate-400 dark:text-slate-500 uppercase tracking-widest font-semibold">
            React Edition
          </p>
        </div>

        {/* Status Indicator */}
        <div className={`text-2xl font-bold transition-all duration-300 ${statusColor}`}>
          {statusMessage}
        </div>

        {/* Game Board Wrapper */}
        <Board 
          board={board} 
          onSquareClick={handleClick} 
          winningLine={winningLine} 
        />

        {/* Controls Layout */}
        <button
          onClick={resetGame}
          className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 font-semibold rounded-xl shadow-md transition-all duration-200 hover:shadow-lg transform active:scale-95"
        >
          Reset Match
        </button>
        
      </div>
    </div>
  );
}

export default App;