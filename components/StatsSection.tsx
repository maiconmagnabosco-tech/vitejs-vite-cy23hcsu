import React, { useMemo } from 'react';
import { Task } from '../types';

interface StatsSectionProps {
  tasks: Task[];
  filteredTasks: Task[];
  filterResponsible: string;
}

const StatsSection: React.FC<StatsSectionProps> = ({
  tasks,
  filteredTasks,
  filterResponsible,
}) => {
  const stats = useMemo(() => {
    const uniqueProjects = Array.from(new Set(tasks.map((t) => t.projectName)));
    const totalProjectsCount = uniqueProjects.length;

    const completedProjectsCount = uniqueProjects.filter((pName) => {
      const projectTasks = tasks.filter((t) => t.projectName === pName);
      return (
        projectTasks.length > 0 &&
        projectTasks.every((t) => t.status === 'done')
      );
    }).length;

    // Adherence logic: In the current scope (global or filtered by person), how many tasks are done vs total
    const scopeTasks = filteredTasks;
    const completedInScope = scopeTasks.filter(
      (t) => t.status === 'done'
    ).length;
    const adherence =
      scopeTasks.length > 0 ? (completedInScope / scopeTasks.length) * 100 : 0;

    return {
      totalProjects: totalProjectsCount,
      completedProjects: completedProjectsCount,
      adherence: parseFloat(adherence.toFixed(1)),
    };
  }, [tasks, filteredTasks]);

  const getAdherenceColor = (value: number) => {
    if (value <= 50.0) return 'text-red-600';
    if (value <= 75.0) return 'text-orange-600';
    if (value <= 95.0) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getAdherenceBg = (value: number) => {
    if (value <= 50.0) return 'bg-red-600';
    if (value <= 75.0) return 'bg-orange-600';
    if (value <= 95.0) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const adherenceColorClass = getAdherenceColor(stats.adherence);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Total Lançados */}
      <div className="bg-[#0a0a0a] border border-white/5 p-8 rounded-[32px] shadow-2xl flex flex-col items-center justify-center text-center piano-surface transform transition-transform hover:scale-[1.02]">
        <p className="text-zinc-500 text-[10px] uppercase font-black tracking-[0.3em] mb-3">
          Total Projetos Lançados
        </p>
        <h4 className="text-5xl font-black text-white tracking-tighter">
          {stats.totalProjects}
        </h4>
      </div>

      {/* Projetos Concluídos */}
      <div className="bg-[#0a0a0a] border border-white/5 p-8 rounded-[32px] shadow-2xl flex flex-col items-center justify-center text-center piano-surface transform transition-transform hover:scale-[1.02]">
        <p className="text-zinc-500 text-[10px] uppercase font-black tracking-[0.3em] mb-3">
          Projetos Concluídos
        </p>
        <h4 className="text-5xl font-black text-white tracking-tighter">
          {stats.completedProjects}
        </h4>
      </div>

      {/* Aderência */}
      <div className="bg-[#0a0a0a] border border-white/5 p-8 rounded-[32px] shadow-2xl flex flex-col items-center justify-center text-center piano-surface transform transition-transform hover:scale-[1.02]">
        <p className="text-zinc-500 text-[10px] uppercase font-black tracking-[0.3em] mb-3">
          {filterResponsible
            ? `Aderência: ${filterResponsible}`
            : 'Aderência Global'}
        </p>
        <div className="flex items-center gap-4">
          <h4
            className={`text-5xl font-black tracking-tighter ${adherenceColorClass}`}
          >
            {stats.adherence}%
          </h4>
          <div className="w-16 h-2 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
            <div
              className={`h-full transition-all duration-1000 ease-out ${getAdherenceBg(
                stats.adherence
              )}`}
              style={{ width: `${stats.adherence}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
