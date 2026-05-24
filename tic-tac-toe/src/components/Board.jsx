import React from 'react';
import { Square } from './Square'; // Note: It imports Square, NOT Board!

export const Board = ({ board, onSquareClick, winningLine }) => {
  return (
    <div className="grid grid-cols-3 gap-3 p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl shadow-inner">
      {board.map((value, index) => {
        const isWinningSquare = winningLine.includes(index);
        return (
          <Square
            key={index}
            value={value}
            onClick={() => onSquareClick(index)}
            highlight={isWinningSquare}
          />
        );
      })}
    </div>
  );
};