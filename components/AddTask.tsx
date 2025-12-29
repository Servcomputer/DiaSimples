
import React, { useState } from 'react';

interface AddTaskProps {
  onAdd: (text: string, isCompleted: boolean, reminder?: number) => void;
}

export const AddTask: React.FC<AddTaskProps> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const [showReminder, setShowReminder] = useState(false);
  const [reminderTime, setReminderTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      const reminderTs = reminderTime ? new Date(reminderTime).getTime() : undefined;
      onAdd(text.trim(), isCompleted, reminderTs);
      setText('');
      setIsCompleted(false);
      setReminderTime('');
      setShowReminder(false);
    }
  };

  return (
    <div className="mb-8">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="O que vamos fazer hoje?"
            className="w-full p-4 pr-40 text-lg bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all placeholder:text-slate-400"
          />
          <div className="absolute right-2 top-2 bottom-2 flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowReminder(!showReminder)}
              className={`h-full px-2 rounded-lg flex items-center justify-center transition-all ${
                reminderTime 
                  ? 'text-emerald-600 bg-emerald-50 border border-emerald-100' 
                  : 'text-slate-400 hover:bg-slate-50'
              }`}
              title="Definir lembrete"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setIsCompleted(!isCompleted)}
              title={isCompleted ? "Adicionar como concluída" : "Adicionar como pendente"}
              className={`h-full px-2 rounded-lg flex items-center justify-center transition-all ${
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
        </div>

        {showReminder && (
          <div className="mt-2 p-3 bg-white border border-slate-100 rounded-xl shadow-lg animate-task-enter z-10 relative">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Quando deseja ser lembrado?</label>
            <div className="flex items-center gap-2">
              <input
                type="datetime-local"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                className="flex-1 p-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              {reminderTime && (
                <button 
                  type="button"
                  onClick={() => { setReminderTime(''); setShowReminder(false); }}
                  className="text-slate-400 hover:text-rose-500"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        )}
      </form>
      
      {isCompleted && !showReminder && (
        <p className="text-xs text-emerald-600 font-medium mt-2 ml-2 flex items-center gap-1 animate-pulse">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          Tarefa será adicionada como concluída
        </p>
      )}
    </div>
  );
};
