import React from 'react';

export const Square = ({ value, onClick, highlight }) => {
  const textColor = value === 'X' ? 'text-blue-500' : 'text-rose-500';
  const bgClass = highlight 
    ? 'bg-emerald-100 dark:bg-emerald-900/40 border-emerald-500' 
    : 'bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/50 border-slate-200 dark:border-slate-700';

  return (
    <button
      className={`h-24 w-24 text-4xl font-bold border-2 rounded-xl transition-all duration-200 transform active:scale-95 shadow-sm flex items-center justify-center ${bgClass} ${textColor}`}
      onClick={onClick}
      aria-label={value ? `Square filled with ${value}` : 'Empty square'}
    >
      {value}
    </button>
  );
};