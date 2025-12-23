import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import KanbanBoard from './components/KanbanBoard';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const savedUser = localStorage.getItem('logged_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleLogin = (email: string) => {
    const userData = { email, isLoggedIn: true };
    setUser(userData);
    localStorage.setItem('logged_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('logged_user');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-red-600/30">
      <nav className="bg-[#0a0a0a] border-b border-white/5 p-4 flex justify-between items-center sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
        <div className="flex-1 flex items-center gap-3">
          <div className="flex flex-col">
            <h1 className="text-sm font-black tracking-tighter text-zinc-100 leading-none">
              Kanban <span className="text-red-600">LOGISTICA</span>
            </h1>
            <div className="flex items-center gap-1 mt-1">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isOnline ? 'bg-green-500 animate-pulse' : 'bg-zinc-600'
                }`}
              ></span>
              <span className="text-[8px] font-bold uppercase tracking-widest text-zinc-500">
                {isOnline ? 'Sincronizado' : 'Modo Offline'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-2 group cursor-default">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6 text-red-600 transition-transform group-hover:scale-110"
            >
              <path d="M20,8L17,5V4a2,2 0 0,0-2-2H9A2,2 0 0,0,7,4V5L4,8V20a2,2 0 0,0,2,2H18a2,2 0 0,0,2-2V8M15,4V5H9V4H15M11,10H13V12H11V10M11,14H13V16H11V14M18,20H6V9l3-3H15l3,3V20Z" />
            </svg>
            <span className="font-black text-sm tracking-tighter hidden sm:inline">
              TRANSMAGNABOSCO
            </span>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-end gap-3">
          <div className="flex flex-col items-end mr-2">
            <span className="text-[10px] font-bold text-zinc-500 uppercase leading-none mb-0.5">
              Colaborador
            </span>
            <span className="text-xs text-zinc-300 font-medium">
              {user.email.split('@')[0]}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="text-[10px] font-bold bg-white/5 hover:bg-red-600/20 border border-white/10 hover:border-red-600/50 px-3 py-1.5 rounded transition-all active:scale-95"
          >
            SAIR
          </button>
        </div>
      </nav>

      <main className="max-w-[1600px] mx-auto p-4 sm:p-8">
        <KanbanBoard />
      </main>

      <footer className="p-8 text-center border-t border-white/5 opacity-20 hover:opacity-100 transition-opacity">
        <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">
          © 2024 Transmagnabosco Logística • Sistema de Gestão Interna
        </p>
      </footer>
    </div>
  );
};

export default App;
