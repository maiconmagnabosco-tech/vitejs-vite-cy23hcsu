import React, { useState, useEffect } from 'react';
import { SECTORS } from '../constants';
import { Task } from '../types';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (task: Omit<Task, 'id' | 'createdAt' | 'status'>) => void;
  initialData?: Task;
}

const NewProjectModal: React.FC<NewProjectModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const [formData, setFormData] = useState({
    projectName: '',
    taskName: '',
    sector: SECTORS[0],
    responsible: '',
    startDate: new Date().toISOString().split('T')[0],
    dueDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        projectName: initialData.projectName,
        taskName: initialData.taskName,
        sector: initialData.sector,
        responsible: initialData.responsible,
        startDate: initialData.startDate,
        dueDate: initialData.dueDate,
      });
    } else {
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        projectName: '',
        taskName: '',
        sector: SECTORS[0],
        responsible: '',
        startDate: today,
        dueDate: today,
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4">
      <div className="bg-[#050505] border border-white/10 w-full max-w-xl rounded-[40px] shadow-[0_0_100px_rgba(0,0,0,1)] overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-[#0a0a0a] p-8 border-b border-white/5 flex justify-between items-center">
          <div>
            <div className="inline-block px-2 py-0.5 bg-red-600 text-[8px] font-black tracking-widest rounded mb-2">
              GERENCIAMENTO
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tighter text-white">
              {initialData ? 'Editar Registro' : 'Lançar Novo Projeto'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="bg-white/5 hover:bg-white/10 p-3 rounded-full transition-colors text-zinc-400 hover:text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 group">
              <label className="block text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-2 group-focus-within:text-red-500 transition-colors">
                Nome do Projeto
              </label>
              <input
                required
                type="text"
                value={formData.projectName}
                onChange={(e) =>
                  setFormData({ ...formData, projectName: e.target.value })
                }
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-red-600 outline-none text-white transition-all"
                placeholder="Ex: Expansão Frota 2024"
              />
            </div>
            <div className="col-span-2 group">
              <label className="block text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-2 group-focus-within:text-red-500 transition-colors">
                Descrição da Tarefa
              </label>
              <input
                required
                type="text"
                value={formData.taskName}
                onChange={(e) =>
                  setFormData({ ...formData, taskName: e.target.value })
                }
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-red-600 outline-none text-white transition-all"
                placeholder="Descreva a atividade..."
              />
            </div>
            <div className="group">
              <label className="block text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-2 group-focus-within:text-red-500 transition-colors">
                Setor Solicitante
              </label>
              <select
                value={formData.sector}
                onChange={(e) =>
                  setFormData({ ...formData, sector: e.target.value })
                }
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-red-600 outline-none text-white appearance-none transition-all"
              >
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="group">
              <label className="block text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-2 group-focus-within:text-red-500 transition-colors">
                Responsável Técnico
              </label>
              <input
                required
                type="text"
                value={formData.responsible}
                onChange={(e) =>
                  setFormData({ ...formData, responsible: e.target.value })
                }
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-red-600 outline-none text-white transition-all"
                placeholder="Nome do colaborador"
              />
            </div>
            <div className="group">
              <label className="block text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-2 group-focus-within:text-red-500 transition-colors">
                Data de Início
              </label>
              <input
                required
                type="date"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-red-600 outline-none text-white transition-all [color-scheme:dark]"
              />
            </div>
            <div className="group">
              <label className="block text-zinc-600 text-[10px] uppercase font-black tracking-widest mb-2 group-focus-within:text-red-500 transition-colors">
                Data Prevista de Conclusão
              </label>
              <input
                required
                type="date"
                value={formData.dueDate}
                onChange={(e) =>
                  setFormData({ ...formData, dueDate: e.target.value })
                }
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 text-sm font-bold focus:ring-1 focus:ring-red-600 outline-none text-white transition-all [color-scheme:dark]"
              />
            </div>
          </div>

          <div className="pt-8 flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-white/5 hover:bg-white/10 text-white font-black py-5 rounded-[20px] transition-all text-[10px] tracking-widest uppercase active:scale-95"
            >
              DESCARTAR
            </button>
            <button
              type="submit"
              className={`flex-[2] font-black py-5 px-8 rounded-[20px] transition-all shadow-2xl text-[10px] tracking-widest uppercase active:scale-95 ${
                initialData
                  ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-900/20'
                  : 'bg-red-600 hover:bg-red-700 shadow-red-900/20'
              }`}
            >
              {initialData ? 'CONFIRMAR ALTERAÇÕES' : 'SALVAR NO SISTEMA'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewProjectModal;
