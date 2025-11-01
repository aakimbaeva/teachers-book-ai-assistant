
import React, { useState } from 'react';
import type { ChapterResult, QuizItem } from '../../types';
import { DownloadIcon } from '../icons';
import { exportToJson } from '../../utils/fileUtils';

interface QuizTabProps {
  chapters: ChapterResult[];
  bookTitle: string;
}

const QuizItemComponent: React.FC<{ item: QuizItem }> = ({ item }) => {
  const [showAnswer, setShowAnswer] = useState(false);
  return (
    <div className="p-4 border rounded-lg bg-slate-50 border-slate-200">
      <p className="text-slate-700">{item.question}</p>
      {showAnswer ? (
         <p className="mt-2 text-lg font-bold text-green-600 bg-green-100 px-3 py-1 rounded inline-block">{item.answer}</p>
      ) : (
        <button onClick={() => setShowAnswer(true)} className="mt-2 text-sm font-medium text-sky-600 hover:text-sky-800">
          Показать ответ
        </button>
      )}
    </div>
  );
};

const QuizTab: React.FC<QuizTabProps> = ({ chapters, bookTitle }) => {
  const handleDownload = () => {
    const allQuizItems = chapters.flatMap((ch, index) => 
        ch.quiz.map(q => ({'Глава': index + 1, ...q}))
    );
    exportToJson(allQuizItems, `${bookTitle.replace('.txt', '')}_quiz.json`);
  };
    
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Викторина "Заполни пропуск"</h3>
        <button
          onClick={handleDownload}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-sky-700 bg-sky-100 rounded-lg hover:bg-sky-200 transition-colors"
        >
          <DownloadIcon className="w-4 h-4 mr-2" />
          Скачать .json
        </button>
      </div>
      <div className="space-y-8">
        {chapters.map((chapter, index) => (
          <div key={index} className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm">
            <h4 className="text-lg font-bold text-slate-800">Глава {index + 1}</h4>
            <div className="mt-4 space-y-4">
              {chapter.quiz.map((q, qIndex) => (
                <QuizItemComponent key={qIndex} item={q} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizTab;
