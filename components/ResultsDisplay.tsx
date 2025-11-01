
import React, { useState } from 'react';
import type { ProcessedBook } from '../types';
import SummaryTab from './tabs/SummaryTab';
import KeywordsTab from './tabs/KeywordsTab';
import QuestionsTab from './tabs/QuestionsTab';
import QuizTab from './tabs/QuizTab';
import EntitiesTab from './tabs/EntitiesTab';

interface ResultsDisplayProps {
  book: ProcessedBook;
}

const TABS = ['Пересказ', 'Ключевые слова', 'Вопросы', 'Викторина', 'Герои и места'];

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ book }) => {
  const [activeTab, setActiveTab] = useState(TABS[0]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Пересказ':
        return <SummaryTab chapters={book.chapters} bookTitle={book.title} />;
      case 'Ключевые слова':
        return <KeywordsTab chapters={book.chapters} bookTitle={book.title} />;
      case 'Вопросы':
        return <QuestionsTab chapters={book.chapters} bookTitle={book.title} />;
      case 'Викторина':
        return <QuizTab chapters={book.chapters} bookTitle={book.title} />;
      case 'Герои и места':
        return <EntitiesTab chapters={book.chapters} bookTitle={book.title} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-slate-800">Готовые материалы по книге:</h2>
      <p className="mt-2 text-lg text-slate-600 font-medium">"{book.title}"</p>
      
      <div className="mt-8 border-b border-slate-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`${
                activeTab === tab
                  ? 'border-sky-600 text-sky-700'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
      
      <div className="mt-6">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default ResultsDisplay;
