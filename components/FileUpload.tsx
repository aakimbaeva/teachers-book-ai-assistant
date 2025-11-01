
import React, { useRef } from 'react';
import { UploadIcon } from './icons';

interface FileUploadProps {
  onFileUpload: (text: string, fileName: string) => void;
  isLoading: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        onFileUpload(text, file.name);
      };
      reader.readAsText(file, 'UTF-8');
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl mx-auto text-center">
      <div className="p-8 border-2 border-dashed rounded-xl border-slate-300 bg-slate-100 hover:border-sky-500 hover:bg-sky-50 transition-colors duration-300">
        <UploadIcon className="w-12 h-12 mx-auto text-slate-400" />
        <h3 className="mt-4 text-xl font-semibold text-slate-800">Загрузите файл с текстом книги</h3>
        <p className="mt-2 text-sm text-slate-500">Поддерживается только формат .txt в кодировке UTF-8</p>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".txt"
          disabled={isLoading}
        />
        <button
          onClick={handleButtonClick}
          disabled={isLoading}
          className="mt-6 inline-flex items-center px-6 py-3 font-semibold text-white transition-colors duration-300 bg-sky-600 rounded-lg shadow-md hover:bg-sky-700 disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          Выбрать файл
        </button>
      </div>
    </div>
  );
};

export default FileUpload;
