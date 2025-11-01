
import React from 'react';
import type { ChapterResult } from '../../types';
import { DownloadIcon } from '../icons';
import { exportToCsv } from '../../utils/fileUtils';

interface QuestionsTabProps {
  chapters: ChapterResult[];
  bookTitle: string;
}

const QuestionsTab: React.FC<QuestionsTabProps> = ({ chapters, bookTitle }) => {
    const handleDownload = () => {
    const data: { 'Глава': number, 'Вопрос': string }[] = [];
    chapters.forEach((ch, index) => {
      ch.discussionQuestions.forEach(q => {
        data.push({
          'Глава': index + 1,
          'Вопрос': q,
        });
      });
    });
    exportToCsv(data, `${bookTitle.replace('.txt', '')}_questions.csv`);
  };
    
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Вопросы для обсуждения</h3>
         <button
          onClick={handleDownload}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-sky-700 bg-sky-100 rounded-lg hover:bg-sky-200 transition-colors"
        >
          <DownloadIcon className="w-4 h-4 mr-2" />
          Скачать .csv
        </button>
      </div>
      <div className="space-y-8">
        {chapters.map((chapter, index) => (
          <div key={index} className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm">
            <h4 className="text-lg font-bold text-slate-800">Глава {index + 1}</h4>
            <ol className="mt-4 space-y-3 list-decimal list-inside">
              {chapter.discussionQuestions.map((q, qIndex) => (
                <li key={qIndex} className="text-slate-700">{q}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionsTab;
