
import React from 'react';
import type { ChapterResult } from '../../types';
import { DownloadIcon } from '../icons';
import { exportToCsv } from '../../utils/fileUtils';

interface KeywordsTabProps {
  chapters: ChapterResult[];
  bookTitle: string;
}

const KeywordsTab: React.FC<KeywordsTabProps> = ({ chapters, bookTitle }) => {
  const handleDownload = () => {
    const data: { 'Глава': number, 'Слово': string, 'Определение': string }[] = [];
    chapters.forEach((ch, index) => {
      ch.keywords.forEach(kw => {
        data.push({
          'Глава': index + 1,
          'Слово': kw.word,
          'Определение': kw.definition,
        });
      });
    });
    exportToCsv(data, `${bookTitle.replace('.txt', '')}_keywords.csv`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Ключевые слова и определения</h3>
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
            <ul className="mt-4 space-y-3">
              {chapter.keywords.map((kw, kwIndex) => (
                <li key={kwIndex}>
                  <p className="font-semibold text-slate-700">{kw.word}</p>
                  <p className="text-slate-600">{kw.definition}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeywordsTab;
