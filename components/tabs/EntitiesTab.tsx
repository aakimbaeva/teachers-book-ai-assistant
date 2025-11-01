
import React from 'react';
import type { ChapterResult } from '../../types';
import { DownloadIcon } from '../icons';
import { exportToCsv } from '../../utils/fileUtils';

interface EntitiesTabProps {
  chapters: ChapterResult[];
  bookTitle: string;
}

const EntitiesTab: React.FC<EntitiesTabProps> = ({ chapters, bookTitle }) => {
    const handleDownload = () => {
    const data: { 'Глава': number, 'Сущность': string, 'Тип': string }[] = [];
    chapters.forEach((ch, index) => {
      ch.entities.characters.forEach(char => {
        data.push({
          'Глава': index + 1,
          'Сущность': char,
          'Тип': 'Персонаж',
        });
      });
      ch.entities.locations.forEach(loc => {
        data.push({
          'Глава': index + 1,
          'Сущность': loc,
          'Тип': 'Место',
        });
      });
    });
    exportToCsv(data, `${bookTitle.replace('.txt', '')}_entities.csv`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Герои и места действия</h3>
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
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-semibold text-slate-600">Персонажи</h5>
                {chapter.entities.characters.length > 0 ? (
                  <ul className="mt-2 space-y-1">
                    {chapter.entities.characters.map((char, charIndex) => (
                      <li key={charIndex} className="text-slate-700 bg-blue-50 px-3 py-1 rounded">{char}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-500 italic mt-2">Не найдено</p>
                )}
              </div>
              <div>
                <h5 className="font-semibold text-slate-600">Места</h5>
                 {chapter.entities.locations.length > 0 ? (
                  <ul className="mt-2 space-y-1">
                    {chapter.entities.locations.map((loc, locIndex) => (
                      <li key={locIndex} className="text-slate-700 bg-amber-50 px-3 py-1 rounded">{loc}</li>
                    ))}
                  </ul>
                 ) : (
                  <p className="text-sm text-slate-500 italic mt-2">Не найдено</p>
                 )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EntitiesTab;
