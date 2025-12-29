
import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Task, MotivationalResponse, User } from './types';
import { AddTask } from './components/AddTask';
import { TaskItem } from './components/TaskItem';
import { MotivationalCard } from './components/MotivationalCard';
import { Login } from './components/Login';
import { FocusMode } from './components/FocusMode';
import { fetchMotivationalMessage } from './services/geminiService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [motivation, setMotivation] = useState<MotivationalResponse | null>(null);
  const [isLoadingMotivation, setIsLoadingMotivation] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const reminderCheckInterval = useRef<number | null>(null);

  // Pedir permissão de notificação
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  // Verificar lembretes
  useEffect(() => {
    reminderCheckInterval.current = window.setInterval(() => {
      const now = Date.now();
      setTasks(prevTasks => {
        let changed = false;
        const newTasks = prevTasks.map(task => {
          if (task.reminder && !task.completed && !task.notified && task.reminder <= now) {
            if ("Notification" in window && Notification.permission === "granted") {
              new Notification("Meu Dia Simples: Lembrete", {
                body: task.text,
                icon: user?.picture
              });
            }
            changed = true;
            return { ...task, notified: true };
          }
          return task;
        });
        return changed ? newTasks : prevTasks;
      });
    }, 30000);

    return () => {
      if (reminderCheckInterval.current) clearInterval(reminderCheckInterval.current);
    };
  }, [user]);

  // Auth Initialization
  useEffect(() => {
    const savedUser = localStorage.getItem('meu-dia-simples-user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Initialize tasks scoped by user
  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem(`tasks-${user.id}`);
      if (saved) {
        setTasks(JSON.parse(saved));
      } else {
        setTasks([]);
      }
    }
  }, [user]);

  // Persist to LocalStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem(`tasks-${user.id}`, JSON.stringify(tasks));
    }
  }, [tasks, user]);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('meu-dia-simples-user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    setTasks([]);
    setMotivation(null);
    setIsFocusMode(false);
    localStorage.removeItem('meu-dia-simples-user');
  };

  const addTask = (text: string, isCompleted: boolean, reminder?: number) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: isCompleted,
      createdAt: Date.now(),
      reminder,
      notified: false
    };
    setTasks(prev => [newTask, ...prev]);
    if (!isCompleted) setMotivation(null);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const isMarkingComplete = !t.completed;
        
        if (isMarkingComplete) {
          // Celebração sutil com confete
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#10b981', '#059669', '#34d399'],
            ticks: 150,
            gravity: 1.5,
            scalar: 0.8,
            shapes: ['circle']
          });
        }

        return { 
          ...t, 
          completed: isMarkingComplete, 
          notified: isMarkingComplete ? t.notified : false 
        };
      }
      return t;
    }));
  };

  const removeTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const checkCompletion = useCallback(async () => {
    if (tasks.length > 0 && tasks.every(t => t.completed)) {
      if (!motivation && !isLoadingMotivation) {
        setIsLoadingMotivation(true);
        const res = await fetchMotivationalMessage(tasks);
        setMotivation(res);
        setIsLoadingMotivation(false);
        setIsFocusMode(false); // Sai do modo foco ao concluir tudo
      }
    } else {
      setMotivation(null);
    }
  }, [tasks, motivation, isLoadingMotivation]);

  useEffect(() => {
    checkCompletion();
  }, [tasks, checkCompletion]);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#f8fafc] py-12">
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 transition-all duration-700 bg-[#f8fafc]">
      <div className="max-w-md mx-auto">
        {!isFocusMode ? (
          <>
            {/* Header com Info do Usuário - Oculto no Modo Foco */}
            <header className="mb-10 flex items-center justify-between animate-task-enter">
              <div className="flex items-center gap-3">
                <img 
                  src={user.picture} 
                  alt={user.name} 
                  className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                />
                <div>
                  <h1 className="text-xl font-bold text-slate-800 leading-tight">Olá, {user.name.split(' ')[0]}!</h1>
                  <button 
                    onClick={handleLogout}
                    className="text-xs text-slate-400 hover:text-rose-500 font-medium transition-colors"
                  >
                    Sair da conta
                  </button>
                </div>
              </div>
              <div className="text-right">
                <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-wider">Meu Dia</h2>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date().toLocaleDateString('pt-BR', { weekday: 'long' })}</p>
              </div>
            </header>

            {/* Botão para Ativar Modo Foco */}
            {tasks.length > 0 && !motivation && (
              <button 
                onClick={() => setIsFocusMode(true)}
                className="w-full mb-6 py-2 px-4 bg-white border border-slate-100 text-slate-500 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-emerald-50 hover:text-emerald-600 transition-all shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Ativar Modo Foco
              </button>
            )}

            {/* Barra de Progresso - Oculta no Modo Foco */}
            {tasks.length > 0 && (
              <div className="mb-8 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 animate-task-enter">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-semibold text-slate-600">Progresso de Hoje</span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                    {progressPercent}%
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-700 ease-out" 
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            <AddTask onAdd={addTask} />

            <div className="space-y-2">
              {tasks.length === 0 ? (
                <div className="text-center py-20 animate-pulse">
                  <div className="text-5xl mb-4 grayscale opacity-50">✨</div>
                  <p className="text-lg font-medium text-slate-400">O que vamos conquistar hoje?</p>
                </div>
              ) : (
                <>
                  {motivation && (
                    <div className="mb-8 animate-task-enter">
                      <MotivationalCard data={motivation} />
                    </div>
                  )}

                  {isLoadingMotivation && (
                    <div className="flex justify-center py-6 mb-4">
                      <div className="flex space-x-2 text-emerald-500 items-center">
                        <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:-.3s]"></div>
                        <div className="w-2 h-2 bg-current rounded-full animate-bounce [animation-delay:-.5s]"></div>
                      </div>
                    </div>
                  )}

                  <div className="max-h-[55vh] overflow-y-auto pr-2 custom-scrollbar space-y-1">
                    {tasks.map(task => (
                      <TaskItem 
                        key={task.id} 
                        task={task} 
                        onToggle={toggleTask} 
                        onRemove={removeTask} 
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </>
        ) : (
          <FocusMode 
            tasks={tasks} 
            onToggle={toggleTask} 
            onExit={() => setIsFocusMode(false)} 
          />
        )}

        {tasks.length > 0 && !isFocusMode && (
          <div className="mt-8 pt-6 border-t border-slate-200 flex justify-between items-center opacity-60">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Foco Total
            </div>
            <div className="text-xs text-slate-400">
              {completedCount} / {tasks.length} concluídas
            </div>
          </div>
        )}
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-short { animation: bounce-short 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default App;
