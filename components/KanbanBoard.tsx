import React, { useState, useMemo, useEffect } from 'react';
import { Task, TaskStatus } from '../types';
import { INITIAL_TASKS, SECTORS, GOOGLE_SHEET_API_URL } from '../constants';
import TaskCard from './TaskCard';
import StatsSection from './StatsSection';
import NewProjectModal from './NewProjectModal';

const KanbanBoard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [filterSector, setFilterSector] = useState('');
  const [filterProject, setFilterProject] = useState('');
  const [filterResponsible, setFilterResponsible] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);

  useEffect(() => {
    const fetchTasks = async () => {
      setIsLoading(true);
      try {
        const saved = localStorage.getItem('kanban_tasks_v2');
        if (saved) {
          try {
            setTasks(JSON.parse(saved));
          } catch (e) {
            console.error('Erro ao ler cache');
          }
        }

        if (
          GOOGLE_SHEET_API_URL &&
          !GOOGLE_SHEET_API_URL.includes('COLE_SEU_LINK')
        ) {
          const response = await fetch(GOOGLE_SHEET_API_URL);
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            setTasks(data);
            localStorage.setItem('kanban_tasks_v2', JSON.stringify(data));
            setError(null);
          } else if (Array.isArray(data) && data.length === 0 && !saved) {
            setTasks(INITIAL_TASKS);
          }
        } else if (!saved) {
          setTasks(INITIAL_TASKS);
        }
      } catch (err) {
        console.error('Erro ao sincronizar com Google Sheets:', err);
        // Silenciosamente falha para modo offline se a URL for inválida ou rede cair
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const syncToCloud = async (updatedTasks: Task[]) => {
    localStorage.setItem('kanban_tasks_v2', JSON.stringify(updatedTasks));

    if (!GOOGLE_SHEET_API_URL || GOOGLE_SHEET_API_URL.includes('COLE_SEU_LINK'))
      return;

    setIsSyncing(true);
    try {
      await fetch(GOOGLE_SHEET_API_URL, {
        method: 'POST',
        mode: 'no-cors',
        cache: 'no-cache',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTasks),
      });
      setError(null);
    } catch (err) {
      console.error('Falha ao salvar na nuvem:', err);
    } finally {
      setIsSyncing(false);
    }
  };

  const projects = useMemo(
    () => Array.from(new Set(tasks.map((t) => t.projectName))),
    [tasks]
  );
  const responsibles = useMemo(
    () => Array.from(new Set(tasks.map((t) => t.responsible))),
    [tasks]
  );

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      return (
        (filterSector === '' || task.sector === filterSector) &&
        (filterProject === '' || task.projectName === filterProject) &&
        (filterResponsible === '' || task.responsible === filterResponsible)
      );
    });
  }, [tasks, filterSector, filterProject, filterResponsible]);

  const handleAddOrEditTask = (
    taskData: Omit<Task, 'id' | 'createdAt' | 'status'>
  ) => {
    let newTasks;
    if (editingTask) {
      newTasks = tasks.map((t) =>
        t.id === editingTask.id
          ? {
              ...t,
              ...taskData,
              completedAt: t.status === 'done' ? t.completedAt : undefined,
            }
          : t
      );
    } else {
      const task: Task = {
        ...taskData,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        status: 'todo',
      };
      newTasks = [...tasks, task];
    }
    setTasks(newTasks);
    syncToCloud(newTasks);
    setEditingTask(undefined);
  };

  const deleteTask = (taskId: string) => {
    const newTasks = tasks.filter((t) => t.id !== taskId);
    setTasks(newTasks);
    syncToCloud(newTasks);
  };

  const moveTask = (taskId: string, newStatus: TaskStatus) => {
    const newTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          status: newStatus,
          completedAt:
            newStatus === 'done' ? new Date().toISOString() : undefined,
        };
      }
      return task;
    });
    setTasks(newTasks);
    syncToCloud(newTasks);
  };

  const columns: {
    title: TaskStatus;
    label: string;
    color: string;
    dotColor: string;
  }[] = [
    {
      title: 'todo',
      label: 'Não Iniciado',
      color: 'border-red-600',
      dotColor: 'bg-red-600',
    },
    {
      title: 'doing',
      label: 'Em Andamento',
      color: 'border-orange-600',
      dotColor: 'bg-orange-600',
    },
    {
      title: 'done',
      label: 'Concluído',
      color: 'border-green-600',
      dotColor: 'bg-green-600',
    },
  ];

  if (isLoading && tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <div className="w-16 h-16 border-t-4 border-red-600 border-solid rounded-full animate-spin"></div>
        <p className="text-zinc-500 font-black uppercase tracking-[0.4em] text-[10px] animate-pulse">
          Carregando Sistema Logístico...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10 fade-in">
      {/* Barra Superior com Filtros e Botão Novo */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#0a0a0a] p-8 rounded-[32px] border border-white/5 shadow-2xl piano-surface">
          <div className="flex flex-col gap-2">
            <label className="text-zinc-500 text-[10px] uppercase font-black tracking-widest px-1">
              Setor
            </label>
            <select
              value={filterSector}
              onChange={(e) => setFilterSector(e.target.value)}
              className="bg-[#050505] border border-white/10 p-3 rounded-xl text-xs font-bold focus:border-red-600 outline-none text-white appearance-none hover:bg-white/5 transition-all cursor-pointer"
            >
              <option value="">Todos os Setores</option>
              {SECTORS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-zinc-500 text-[10px] uppercase font-black tracking-widest px-1">
              Projeto
            </label>
            <select
              value={filterProject}
              onChange={(e) => setFilterProject(e.target.value)}
              className="bg-[#050505] border border-white/10 p-3 rounded-xl text-xs font-bold focus:border-red-600 outline-none text-white appearance-none hover:bg-white/5 transition-all cursor-pointer"
            >
              <option value="">Todos os Projetos</option>
              {projects.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-zinc-500 text-[10px] uppercase font-black tracking-widest px-1">
              Responsável
            </label>
            <select
              value={filterResponsible}
              onChange={(e) => setFilterResponsible(e.target.value)}
              className="bg-[#050505] border border-white/10 p-3 rounded-xl text-xs font-bold focus:border-red-600 outline-none text-white appearance-none hover:bg-white/5 transition-all cursor-pointer"
            >
              <option value="">Todos os Responsáveis</option>
              {responsibles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:w-[300px] flex items-stretch">
          <button
            onClick={() => {
              setEditingTask(undefined);
              setIsModalOpen(true);
            }}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black rounded-[32px] transition-all flex items-center justify-center gap-4 shadow-[0_10px_30px_rgba(220,38,38,0.2)] active:scale-95 group"
          >
            <div className="bg-white/20 p-2 rounded-xl group-hover:rotate-90 transition-transform duration-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
            <span className="text-xs tracking-[0.2em] font-black uppercase">
              Novo Projeto
            </span>
          </button>
        </div>
      </div>

      <StatsSection
        tasks={tasks}
        filteredTasks={filteredTasks}
        filterResponsible={filterResponsible}
      />

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
        {columns.map((col) => (
          <div
            key={col.title}
            className={`flex flex-col gap-6 rounded-[32px] p-6 bg-[#080808] border border-white/5 shadow-xl transition-all duration-300 min-h-[600px] ${
              dragOverColumn === col.title
                ? 'ring-1 ring-red-500/50 bg-[#0d0d0d]'
                : ''
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverColumn(col.title);
            }}
            onDrop={(e) => {
              const taskId = e.dataTransfer.getData('taskId');
              moveTask(taskId, col.title);
              setDragOverColumn(null);
            }}
            onDragLeave={() => setDragOverColumn(null)}
          >
            <div
              className={`flex justify-between items-center pb-4 border-b ${col.color.replace(
                'border-',
                'border-opacity-30 border-'
              )}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-2.5 h-2.5 rounded-full ${col.dotColor} shadow-[0_0_8px_rgba(255,255,255,0.2)]`}
                ></div>
                <h3 className="font-black uppercase tracking-[0.2em] text-xs text-zinc-300">
                  {col.label}
                </h3>
              </div>
              <span className="bg-white/5 px-3 py-1 rounded-lg text-[10px] font-bold text-zinc-500">
                {filteredTasks.filter((t) => t.status === col.title).length}
              </span>
            </div>

            <div className="flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar max-h-[800px]">
              {filteredTasks
                .filter((t) => t.status === col.title)
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onStatusChange={(status) => moveTask(task.id, status)}
                    onEdit={(t) => {
                      setEditingTask(t);
                      setIsModalOpen(true);
                    }}
                    onDelete={deleteTask}
                  />
                ))}
              {filteredTasks.filter((t) => t.status === col.title).length ===
                0 && (
                <div className="flex flex-col items-center justify-center py-20 opacity-10">
                  <p className="text-[9px] font-black uppercase tracking-widest text-zinc-500">
                    Sem Tarefas
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <NewProjectModal
          isOpen={isModalOpen}
          initialData={editingTask}
          onClose={() => {
            setIsModalOpen(false);
            setEditingTask(undefined);
          }}
          onSubmit={handleAddOrEditTask}
        />
      )}
    </div>
  );
};

export default KanbanBoard;
