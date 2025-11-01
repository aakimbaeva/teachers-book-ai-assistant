
import React, { useState, useCallback } from 'react';
import FileUpload from './components/FileUpload';
import Loader from './components/Loader';
import ResultsDisplay from './components/ResultsDisplay';
import { generateMaterialsForBook } from './services/geminiService';
import type { ChapterResult, ProcessedBook } from './types';
import { BookOpenIcon, SparklesIcon } from './components/icons';

type Status = 'idle' | 'processing' | 'success' | 'error';

const App: React.FC = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [processedBook, setProcessedBook] = useState<ProcessedBook | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = useCallback(async (text: string, fileName: string) => {
    setStatus('processing');
    setError(null);
    setProcessedBook(null);
    try {
      const results: ChapterResult[] = await generateMaterialsForBook(text);
      setProcessedBook({ title: fileName, chapters: results });
      setStatus('success');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      setStatus('error');
    }
  }, []);
  
  const handleReset = () => {
    setStatus('idle');
    setProcessedBook(null);
    setError(null);
  }

  const renderContent = () => {
    switch (status) {
      case 'idle':
        return <FileUpload onFileUpload={handleFileUpload} isLoading={false} />;
      case 'processing':
        return <Loader message="Анализируем книгу и создаем материалы..." />;
      case 'success':
        return processedBook && (
          <div className="w-full flex flex-col items-center">
             <ResultsDisplay book={processedBook} />
             <button
               onClick={handleReset}
               className="mt-12 inline-flex items-center px-6 py-3 font-semibold text-white transition-colors duration-300 bg-sky-600 rounded-lg shadow-md hover:bg-sky-700"
             >
                Обработать другую книгу
             </button>
          </div>
        );
      case 'error':
        return (
          <div className="text-center p-8 bg-red-50 border border-red-200 rounded-lg">
            <h3 className="text-xl font-semibold text-red-700">Произошла ошибка</h3>
            <p className="mt-2 text-red-600">{error}</p>
            <button
              onClick={handleReset}
              className="mt-6 px-5 py-2 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700"
            >
              Попробовать снова
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <header className="w-full max-w-5xl mx-auto text-center mb-10">
        <div className="inline-flex items-center gap-4">
          <BookOpenIcon className="w-10 h-10 text-sky-600" />
          <h1 className="text-4xl font-bold text-slate-800">Teacher's Book Assistant</h1>
          <SparklesIcon className="w-10 h-10 text-amber-500" />
        </div>
        <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
          AI-помощник для учителей: загрузите текст книги и получите готовые материалы для урока — пересказы, вопросы, викторины и многое другое.
        </p>
      </header>
      <main className="w-full max-w-5xl mx-auto flex-grow flex items-start justify-center">
        {renderContent()}
      </main>
       <footer className="w-full max-w-5xl mx-auto text-center mt-12 text-sm text-slate-400">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
