
import React from 'react';
import { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onRemove }) => {
  const isPendingReminder = !!task.reminder && !task.completed && task.reminder > Date.now();

  const formatReminder = (ts: number) => {
    const date = new Date(ts);
    return date.toLocaleString('pt-BR', { 
      day: '2-digit', 
      month: '2-digit', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`
      flex items-center justify-between p-4 mb-3 rounded-xl shadow-sm border transition-all duration-300 group task-enter
      ${isPendingReminder 
        ? 'bg-gradient-to-r from-emerald-50/50 to-white border-emerald-100 border-l-4 border-l-emerald-500 shadow-emerald-100/50' 
        : 'bg-white border-slate-100 hover:shadow-md'}
    `}>
      <div className="flex items-center space-x-3 flex-1 overflow-hidden">
        <button
          onClick={() => onToggle(task.id)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            task.completed 
              ? 'bg-emerald-500 border-emerald-500 scale-110 shadow-lg shadow-emerald-200' 
              : 'border-slate-300 hover:border-emerald-400 hover:scale-105'
          }`}
        >
          {task.completed && (
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
        
        <div className="flex flex-col overflow-hidden">
          <div className="flex items-center gap-2">
            <span 
              className={`truncate transition-all duration-300 ${
                task.completed 
                  ? 'line-through text-slate-400 decoration-slate-300' 
                  : `text-lg font-medium ${isPendingReminder ? 'text-emerald-900' : 'text-slate-700'}`
              }`}
            >
              {task.text}
            </span>
            {isPendingReminder && (
              <svg className="w-4 h-4 text-emerald-500 animate-swing flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            )}
          </div>

          {task.reminder && !task.completed && (
            <div className={`
              flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded-lg mt-1 w-fit uppercase tracking-wider transition-all
              ${isPendingReminder 
                ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-200' 
                : 'bg-slate-100 text-slate-400'}
            `}>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-mono">{formatReminder(task.reminder)}</span>
            </div>
          )}
        </div>
      </div>
      
      <button
        onClick={() => onRemove(task.id)}
        className="opacity-0 group-hover:opacity-100 transition-all duration-200 p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg flex-shrink-0 ml-2"
        title="Remover tarefa"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>

      <style>{`
        @keyframes swing {
          0%, 100% { transform: rotate(0deg); }
          20% { transform: rotate(15deg); }
          40% { transform: rotate(-10deg); }
          60% { transform: rotate(5deg); }
          80% { transform: rotate(-5deg); }
        }
        .animate-swing {
          animation: swing 2s ease-in-out infinite;
          transform-origin: top center;
        }
      `}</style>
    </div>
  );
};
