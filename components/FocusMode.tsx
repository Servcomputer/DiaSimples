
import React, { useState, useEffect } from 'react';
import { Task } from '../types';

interface FocusModeProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onExit: () => void;
}

export const FocusMode: React.FC<FocusModeProps> = ({ tasks, onToggle, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filtra para mostrar apenas tarefas não concluídas preferencialmente, 
  // mas permite navegar em todas se desejar
  const currentTask = tasks[currentIndex];

  const nextTask = () => {
    setCurrentIndex((prev) => (prev + 1) % tasks.length);
  };

  const prevTask = () => {
    setCurrentIndex((prev) => (prev - 1 + tasks.length) % tasks.length);
  };

  // Avança automaticamente ao concluir
  useEffect(() => {
    if (currentTask?.completed) {
      const timer = setTimeout(() => {
        if (tasks.some(t => !t.completed)) {
          // Busca a próxima pendente
          const nextPendingIndex = tasks.findIndex((t, i) => i > currentIndex && !t.completed);
          if (nextPendingIndex !== -1) {
            setCurrentIndex(nextPendingIndex);
          } else {
            const firstPendingIndex = tasks.findIndex(t => !t.completed);
            if (firstPendingIndex !== -1) setCurrentIndex(firstPendingIndex);
          }
        }
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [currentTask?.completed, tasks, currentIndex]);

  if (!currentTask) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 animate-task-enter">
        <div className="text-6xl mb-6">🧘</div>
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Nada para focar agora</h2>
        <button 
          onClick={onExit}
          className="px-6 py-3 bg-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-200 hover:scale-105 transition-transform"
        >
          Voltar à Lista
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 animate-task-enter relative">
      <button 
        onClick={onExit}
        className="absolute top-0 right-0 p-2 text-slate-400 hover:text-rose-500 transition-colors flex items-center gap-1 font-bold text-xs uppercase tracking-widest"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
        Sair do Foco
      </button>

      <div className="w-full max-w-lg text-center">
        <div className="mb-12">
          <span className="text-xs font-bold text-emerald-500 uppercase tracking-[0.3em] mb-4 block animate-pulse">
            Modo Foco Ativo
          </span>
          <h2 className={`text-4xl sm:text-5xl font-extrabold transition-all duration-500 ${currentTask.completed ? 'text-emerald-500 scale-95 opacity-50' : 'text-slate-800'}`}>
            {currentTask.text}
          </h2>
          {currentTask.reminder && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full text-slate-500 text-sm font-bold">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {new Date(currentTask.reminder).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-8 mb-16">
          <button 
            onClick={prevTask}
            className="p-4 text-slate-300 hover:text-emerald-500 transition-colors hover:bg-emerald-50 rounded-full"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => onToggle(currentTask.id)}
            className={`w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all duration-500 transform ${
              currentTask.completed 
                ? 'bg-emerald-500 border-emerald-500 shadow-2xl shadow-emerald-200 scale-110' 
                : 'border-slate-200 hover:border-emerald-400 bg-white hover:scale-105 active:scale-95'
            }`}
          >
            {currentTask.completed ? (
              <svg className="w-12 h-12 text-white animate-bounce-short" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <div className="w-4 h-4 bg-slate-200 rounded-full group-hover:bg-emerald-200" />
            )}
          </button>

          <button 
            onClick={nextTask}
            className="p-4 text-slate-300 hover:text-emerald-500 transition-colors hover:bg-emerald-50 rounded-full"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="flex gap-2 justify-center">
          {tasks.map((_, i) => (
            <div 
              key={i}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                i === currentIndex ? 'w-8 bg-emerald-500' : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
