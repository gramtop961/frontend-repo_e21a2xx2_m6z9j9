import React, { useMemo, useState } from 'react';
import HeroSection from './components/HeroSection';
import TaskSections from './components/TaskSections';
import JournalSection from './components/JournalSection';
import BottomNav from './components/BottomNav';

const initialTasks = [
  {
    id: 't1',
    title: 'Review lecture notes',
    description: 'Skim CS201 notes for spaced repetition',
    date: new Date().toLocaleDateString(),
    time: '09:00 AM',
    location: 'Library',
    priority: 'High',
    done: false,
  },
  {
    id: 't2',
    title: 'Hydration break',
    description: 'Drink a glass of water',
    date: new Date().toLocaleDateString(),
    time: '10:30 AM',
    location: '',
    priority: 'Low',
    done: false,
  },
  {
    id: 't3',
    title: 'Memory exercise',
    description: '2-minute recall of yesterday tasks',
    date: new Date().toLocaleDateString(),
    time: '12:00 PM',
    location: 'Dorm',
    priority: 'Medium',
    done: true,
  },
  {
    id: 't4',
    title: 'Group study plan',
    description: 'Outline topics for Friday session',
    date: new Date(Date.now() + 86400000).toLocaleDateString(),
    time: '04:00 PM',
    location: 'Cafe',
    priority: 'Medium',
    done: false,
  },
  {
    id: 't5',
    title: 'Gym - light cardio',
    description: '20 min jog + stretch',
    date: new Date(Date.now() + 2 * 86400000).toLocaleDateString(),
    time: '06:30 PM',
    location: 'Rec Center',
    priority: 'Low',
    done: false,
  },
  {
    id: 't6',
    title: 'Submit lab report',
    description: 'Upload PDF to portal',
    date: new Date(Date.now() + 3 * 86400000).toLocaleDateString(),
    time: '11:59 PM',
    location: 'Online',
    priority: 'High',
    done: false,
  },
];

export default function App() {
  const [active, setActive] = useState('home');
  const [userName, setUserName] = useState('Anirban');
  const [companionName, setCompanionName] = useState('Alex');
  const [tasks, setTasks] = useState(initialTasks);
  const [showAdd, setShowAdd] = useState(false);
  const [journal, setJournal] = useState([]);

  const handleToggleDone = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = form.get('title');
    const description = form.get('description');
    const date = form.get('date');
    const time = form.get('time');
    const location = form.get('location');
    const priority = form.get('priority');
    if (!title) return;
    setTasks((prev) => [
      {
        id: crypto.randomUUID(),
        title,
        description,
        date,
        time,
        location,
        priority,
        done: false,
      },
      ...prev,
    ]);
    setShowAdd(false);
  };

  const handleSaveJournal = (entry) => setJournal((j) => [entry, ...j]);

  const streak = useMemo(() => {
    const doneToday = tasks.filter((t) => t.done).length;
    return Math.max(1, 4 + Math.min(doneToday, 3));
  }, [tasks]);

  return (
    <div className="mx-auto max-w-md bg-white px-4 pb-24 pt-4 font-inter text-gray-900">
      <header className="mb-4">
        <HeroSection userName={userName} streak={streak} onProfile={() => setActive('profile')} />
      </header>

      {active === 'home' && (
        <main className="space-y-6">
          <TaskSections tasks={tasks} onToggleDone={handleToggleDone} onOpenAdd={() => setShowAdd(true)} />
          <JournalSection onSaveEntry={handleSaveJournal} />
          {journal.length > 0 && (
            <section className="space-y-2">
              <h4 className="text-sm font-medium text-gray-700">Recent Entries</h4>
              <ul className="space-y-2">
                {journal.slice(0, 3).map((j) => (
                  <li key={j.id} className="rounded-xl border border-gray-100 bg-gray-50 p-3">
                    <p className="text-xs text-gray-500">{new Date(j.date).toLocaleString()} · {j.tag}</p>
                    <p className="mt-1 text-sm text-gray-800">{j.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </main>
      )}

      {active === 'profile' && (
        <main className="space-y-6">
          <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <h3 className="text-lg font-semibold">Profile</h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="text-sm text-gray-700">
                <span className="mb-1 block">Your name</span>
                <input
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                />
              </label>
              <label className="text-sm text-gray-700">
                <span className="mb-1 block">Companion name</span>
                <input
                  value={companionName}
                  onChange={(e) => setCompanionName(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                />
              </label>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              Your companion will use this name in reminders and motivational nudges.
            </p>
          </section>

          <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold">My Achievements</h4>
            <p className="mt-1 text-sm text-gray-600">Tasks completed: {tasks.filter(t => t.done).length}</p>
            <p className="text-sm text-gray-600">Journal entries: {journal.length}</p>
          </section>
        </main>
      )}

      {showAdd && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/30 p-4">
          <form
            onSubmit={handleAddTask}
            className="w-full max-w-md rounded-t-2xl bg-white p-4 shadow-xl"
          >
            <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-gray-200" />
            <h3 className="mb-3 text-lg font-semibold">Add Task</h3>
            <div className="grid grid-cols-1 gap-3">
              <input name="title" placeholder="Task Title" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
              <textarea name="description" placeholder="Description" className="h-20 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input name="date" type="date" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
                <input name="time" type="time" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
              </div>
              <input name="location" placeholder="Location (optional)" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
              <select name="priority" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setShowAdd(false)} className="rounded-full px-4 py-2 text-sm text-gray-600 hover:bg-gray-100">Cancel</button>
              <button type="submit" className="rounded-full bg-[#B57EDC] px-4 py-2 text-sm font-medium text-white hover:bg-[#a46ad8]">Save</button>
            </div>
          </form>
        </div>
      )}

      <BottomNav
        active={active}
        onNavigate={setActive}
        onQuickAdd={() => setShowAdd(true)}
        onOpenJournal={() => setActive('home')}
      />
    </div>
  );
}
