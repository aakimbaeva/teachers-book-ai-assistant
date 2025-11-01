
import React from 'react';
import type { ChapterResult } from '../../types';
import { DownloadIcon } from '../icons';
import { exportToCsv } from '../../utils/fileUtils';

interface SummaryTabProps {
  chapters: ChapterResult[];
  bookTitle: string;
}

const SummaryTab: React.FC<SummaryTabProps> = ({ chapters, bookTitle }) => {
  const handleDownload = () => {
    const data = chapters.map((ch, index) => ({
      'Глава': index + 1,
      'Краткий пересказ': ch.summary,
    }));
    exportToCsv(data, `${bookTitle.replace('.txt', '')}_summaries.csv`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Краткий пересказ по главам</h3>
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
            <p className="mt-3 text-slate-600 leading-relaxed">{chapter.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SummaryTab;
