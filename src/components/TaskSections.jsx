import React, { useMemo } from 'react';
import { Calendar, CheckCircle2, MapPin, Clock, Star, Plus, Sparkles } from 'lucide-react';

const Badge = ({ children, color = 'bg-[#B57EDC]/15 text-[#7a4fb1]' }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${color}`}>{children}</span>
);

const TaskCard = ({ task, onToggle }) => {
  const priorityColors = {
    Low: 'bg-emerald-50 text-emerald-700',
    Medium: 'bg-amber-50 text-amber-700',
    High: 'bg-rose-50 text-rose-700',
  };
  return (
    <div className="flex items-start justify-between rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="flex-1 pr-3">
        <div className="flex items-center gap-2">
          <h4 className={`font-semibold ${task.done ? 'line-through text-gray-400' : 'text-gray-900'}`}>{task.title}</h4>
          <Badge color={priorityColors[task.priority] || ''}>{task.priority}</Badge>
        </div>
        {task.description && (
          <p className="mt-1 text-sm text-gray-600">{task.description}</p>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500">
          <span className="inline-flex items-center gap-1"><Calendar className="h-4 w-4" />{task.date}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{task.time}</span>
          {task.location && (
            <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{task.location}</span>
          )}
        </div>
      </div>
      <button
        onClick={() => onToggle(task.id)}
        className={`mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full border transition ${
          task.done ? 'border-emerald-200 bg-emerald-50 text-emerald-600' : 'border-gray-200 text-gray-500 hover:bg-gray-50'
        }`}
        aria-label="Mark complete"
      >
        <CheckCircle2 className="h-5 w-5" />
      </button>
    </div>
  );
};

const TipsCard = () => (
  <div className="rounded-xl border border-gray-100 bg-gradient-to-br from-white to-purple-50 p-4 shadow-sm">
    <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#B57EDC]/10 px-2.5 py-1 text-xs font-medium text-[#7a4fb1]">
      <Sparkles className="h-4 w-4" /> Daily Brain Boost
    </div>
    <p className="text-sm text-gray-700">
      Memory tip: Use the “2-minute review” — skim today’s tasks and journal entries before you start.
    </p>
  </div>
);

const Achievements = ({ totalDone }) => (
  <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
    <div className="flex items-center gap-2">
      <Star className="h-5 w-5 text-[#B57EDC]" />
      <h4 className="font-semibold text-gray-900">Achievements</h4>
    </div>
    <p className="mt-1 text-sm text-gray-600">Completed tasks this week</p>
    <p className="mt-2 text-2xl font-semibold text-gray-900">{totalDone}</p>
  </div>
);

const TaskSections = ({ tasks, onToggleDone, onOpenAdd }) => {
  const today = new Date().toLocaleDateString(undefined, { weekday: 'long' });
  const todaysTasks = useMemo(() => tasks.slice(0, 3), [tasks]);
  const weeklyTasks = useMemo(() => tasks.slice(3, 7), [tasks]);
  const totalDone = tasks.filter(t => t.done).length;

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Today’s Tasks · {today}</h3>
        <button
          onClick={onOpenAdd}
          className="inline-flex items-center gap-2 rounded-full bg-[#B57EDC] px-3 py-2 text-sm font-medium text-white shadow hover:bg-[#a46ad8]"
        >
          <Plus className="h-4 w-4" /> Add Task
        </button>
      </div>
      <div className="space-y-3">
        {todaysTasks.map(task => (
          <TaskCard key={task.id} task={task} onToggle={onToggleDone} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-700">Weekly Overview</h4>
          {weeklyTasks.map(task => (
            <TaskCard key={task.id} task={task} onToggle={onToggleDone} />
          ))}
        </div>
        <div className="space-y-4">
          <Achievements totalDone={totalDone} />
          <TipsCard />
        </div>
      </div>
    </section>
  );
};

export default TaskSections;
