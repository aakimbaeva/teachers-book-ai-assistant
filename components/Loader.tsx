
import React from 'react';

const Loader: React.FC<{ message: string }> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-sky-600"></div>
      <h2 className="mt-6 text-xl font-semibold text-slate-700">{message}</h2>
      <p className="mt-2 text-slate-500">Это может занять несколько минут в зависимости от размера книги...</p>
    </div>
  );
};

export default Loader;
