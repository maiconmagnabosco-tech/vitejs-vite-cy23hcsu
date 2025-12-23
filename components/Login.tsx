import React, { useState, useMemo } from 'react';
import { UNIVERSAL_PASSWORD, ALLOWED_DOMAIN } from '../constants';

interface LoginProps {
  onLogin: (email: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState(ALLOWED_DOMAIN);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.toLowerCase().endsWith(ALLOWED_DOMAIN)) {
      setError(`Utilize um e-mail com domínio ${ALLOWED_DOMAIN}`);
      return;
    }

    if (password !== UNIVERSAL_PASSWORD) {
      setError('Senha incorreta.');
      return;
    }

    onLogin(email);
  };

  const floatingBoxes = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 50 + 30,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.15 + 0.05,
    }));
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image Profissional de Carreta - Scania/Volvo style */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0 transition-transform duration-[40s] scale-110 animate-pulse"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1586191582119-2925c6ec1847?q=80&w=2000&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Efeito de Partículas Sutis */}
      <div className="absolute inset-0 pointer-events-none z-5">
        {floatingBoxes.map((box) => (
          <div
            key={box.id}
            className="absolute text-red-600/20"
            style={{
              left: box.left,
              top: box.top,
              opacity: box.opacity,
              animation: `float ${box.duration}s infinite linear`,
              animationDelay: `${box.delay}s`,
            }}
          >
            <div className="w-2 h-2 rounded-full bg-red-600 blur-[1px]"></div>
          </div>
        ))}
      </div>

      <style>
        {`
          @keyframes float {
            0% { transform: translate(0, 0); }
            50% { transform: translate(20px, -50px); }
            100% { transform: translate(0, 0); }
          }
          .glass-panel {
            background: rgba(10, 10, 10, 0.7);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.9);
          }
        `}
      </style>

      <div className="relative z-10 w-full max-w-[480px] p-10 rounded-[32px] glass-panel fade-in mx-4">
        <div className="mb-10 text-center">
          <div className="inline-block px-4 py-1.5 bg-red-600 text-white text-[10px] font-black tracking-[0.3em] rounded-full mb-6 shadow-[0_0_20px_rgba(220,38,38,0.5)]">
            SISTEMA INTEGRADO
          </div>
          <h1 className="text-5xl font-black text-white tracking-tighter leading-none mb-2">
            KANBAN
          </h1>
          <h2 className="text-3xl font-black text-red-600 tracking-tighter leading-none">
            LOGÍSTICA
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-transparent via-zinc-500 to-transparent mx-auto mt-6"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="group">
            <label className="block text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-2 ml-1">
              E-mail Corporativo
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-red-600 focus:bg-black/60 transition-all placeholder:text-zinc-700 font-medium text-sm"
              placeholder="seu.nome@transmagnabosco.com.br"
            />
          </div>
          <div className="group">
            <label className="block text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-2 ml-1">
              Senha de Acesso
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-red-600 focus:bg-black/60 transition-all placeholder:text-zinc-700 font-medium text-sm"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="bg-red-950/30 border border-red-500/20 text-red-400 text-[11px] font-bold p-3 rounded-lg text-center animate-pulse">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full h-14 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-black rounded-xl transition-all shadow-lg shadow-red-900/20 uppercase tracking-[0.2em] text-xs mt-4 transform active:scale-[0.98]"
          >
            Entrar no Sistema
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-zinc-600 text-[9px] uppercase font-bold tracking-[0.2em]">
            Transmagnabosco • V3.0
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
