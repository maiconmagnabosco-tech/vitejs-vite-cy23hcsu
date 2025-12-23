import React from 'react';
import { Task, TaskStatus } from '../types';
import { format, differenceInDays, isAfter } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onStatusChange: (status: TaskStatus) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const parseDate = (dateString: string) => {
  if (!dateString) return new Date();
  // Handle ISO strings with time (e.g. from toISOString())
  if (dateString.includes('T')) {
    return new Date(dateString);
  }
  // Handle YYYY-MM-DD specifically to ensure local time (avoiding UTC conversion issues)
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
};

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onStatusChange,
  onEdit,
  onDelete,
}) => {
  const isDelayed =
    !task.completedAt && isAfter(new Date(), parseDate(task.dueDate));
  const daysDiff = differenceInDays(parseDate(task.dueDate), new Date());

  let completionInfo = '';
  let completionStatusEmoji = '😊';

  if (task.status === 'done' && task.completedAt) {
    const delay = differenceInDays(
      parseDate(task.completedAt),
      parseDate(task.dueDate)
    );
    if (delay <= 0) {
      completionInfo = `Concluído no prazo`;
      completionStatusEmoji = '😊';
    } else {
      completionInfo = `Concluído fora do prazo (${delay} dias)`;
      completionStatusEmoji = '😊'; // User requested happy emoji even if late for completed
    }
  }

  const getStyle = () => {
    switch (task.status) {
      case 'todo':
        return 'bg-red-600 border-red-500';
      case 'doing':
        return 'bg-orange-600 border-orange-500';
      case 'done':
        return 'bg-green-600 border-green-500';
      default:
        return 'bg-zinc-800 border-zinc-700';
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('taskId', task.id);
    e.dataTransfer.effectAllowed = 'move';
    (e.target as HTMLElement).style.opacity = '0.5';
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).style.opacity = '1';
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`relative p-5 rounded-xl border-t-8 shadow-2xl transition-all hover:scale-[1.03] cursor-grab active:cursor-grabbing min-h-[220px] flex flex-col ${getStyle()}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-black uppercase tracking-tighter text-white/90 bg-black/20 self-start px-2 py-0.5 rounded">
            {task.projectName}
          </span>
          <h4 className="text-white text-lg font-black leading-tight pr-12 drop-shadow-md">
            {task.taskName}
          </h4>
        </div>

        <div className="absolute top-4 right-4 flex gap-1.5 opacity-0 hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="bg-white/20 hover:bg-white/30 p-2 rounded-lg shadow-md transition-colors backdrop-blur-sm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
              />
            </svg>
          </button>
          <button
            onClick={() => {
              if (window.confirm('Deseja realmente excluir esta tarefa?')) {
                onDelete(task.id);
              }
            }}
            className="bg-black/20 hover:bg-red-800 p-2 rounded-lg shadow-md transition-colors backdrop-blur-sm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <div className="bg-black/30 px-3 py-1 rounded-md text-[11px] font-bold text-white flex items-center gap-1.5">
          <span>📍</span> {task.sector}
        </div>
        <div className="bg-black/30 px-3 py-1 rounded-md text-[11px] font-bold text-white flex items-center gap-1.5">
          <span>👤</span> {task.responsible}
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-white/20 grid grid-cols-2 gap-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-black text-white/70">
            Início
          </span>
          <span className="text-sm font-black text-white">
            {format(parseDate(task.startDate), 'dd/MM/yy')}
          </span>
        </div>
        <div className="flex flex-col items-end text-right">
          <span className="text-[10px] uppercase font-black text-white/70">
            Previsão
          </span>
          <span className="text-sm font-black text-white">
            {format(parseDate(task.dueDate), 'dd/MM/yy')}
          </span>
        </div>
      </div>

      <div className="flex justify-between items-center mt-3 bg-black/10 p-2 rounded-lg">
        <div className="text-[10px] font-black uppercase text-white/90">
          Prazo
        </div>
        <div className="flex items-center gap-1.5">
          {task.status === 'todo' && (
            <>
              <span className="text-xl">😐</span>
              <span className="text-xs font-black text-white">
                {Math.abs(daysDiff)} dias
              </span>
            </>
          )}

          {task.status === 'doing' && (
            <>
              {isDelayed ? (
                <>
                  <span className="text-xl">⚠️</span>
                  <span className="text-xs font-black text-white">
                    {Math.abs(daysDiff)} dias atraso
                  </span>
                </>
              ) : (
                <>
                  <span className="text-xl">😊</span>
                  <span className="text-xs font-black text-white">
                    {daysDiff} dias rest.
                  </span>
                </>
              )}
            </>
          )}

          {task.status === 'done' && (
            <div className="flex items-center gap-2">
              <span className="text-xl">{completionStatusEmoji}</span>
              <span className="text-[10px] font-black uppercase tracking-tighter leading-none text-right text-white">
                {completionInfo}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
