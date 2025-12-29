
import React, { useState } from 'react';

interface AddTaskProps {
  onAdd: (text: string, isCompleted: boolean) => void;
}

export const AddTask: React.FC<AddTaskProps> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim(), isCompleted);
      setText('');
      setIsCompleted(false);
    }
  };

  return (
    <div className="mb-8">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="O que vamos fazer hoje?"
          className="w-full p-4 pr-32 text-lg bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all placeholder:text-slate-400"
        />
        <div className="absolute right-2 top-2 bottom-2 flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIsCompleted(!isCompleted)}
            title={isCompleted ? "Adicionar como concluída" : "Adicionar como pendente"}
            className={`h-full px-3 rounded-lg flex items-center justify-center transition-all ${
              isCompleted 
                ? 'bg-emerald-100 text-emerald-600 border border-emerald-200' 
                : 'text-slate-400 hover:bg-slate-50'
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </button>
          
          <button
            type="submit"
            disabled={!text.trim()}
            className="h-full px-4 bg-emerald-500 text-white rounded-xl font-semibold hover:bg-emerald-600 disabled:opacity-50 disabled:bg-slate-300 transition-all flex items-center justify-center shadow-lg shadow-emerald-200"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </form>
      {isCompleted && (
        <p className="text-xs text-emerald-600 font-medium mt-2 ml-2 flex items-center gap-1 animate-pulse">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          Tarefa será adicionada como concluída
        </p>
      )}
    </div>
  );
};
