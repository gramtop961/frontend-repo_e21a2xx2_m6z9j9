import React from 'react';
import { Plus, Mic, Notebook, Home, User } from 'lucide-react';

const BottomNav = ({ active = 'home', onNavigate, onQuickAdd, onOpenJournal }) => {
  const Item = ({ id, label, icon: Icon, onClick }) => (
    <button
      onClick={onClick || (() => onNavigate(id))}
      className={`flex flex-col items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs ${
        active === id ? 'text-[#7a4fb1]' : 'text-gray-500'
      }`}
    >
      <Icon className={`h-5 w-5 ${active === id ? 'text-[#B57EDC]' : ''}`} />
      <span>{label}</span>
    </button>
  );

  return (
    <nav className="sticky bottom-0 z-20 w-full rounded-t-2xl border-t border-gray-200 bg-white/95 px-4 py-2 backdrop-blur">
      <div className="mx-auto grid max-w-md grid-cols-5 items-center">
        <Item id="home" label="Home" icon={Home} />
        <Item id="profile" label="Profile" icon={User} />
        <button
          onClick={onQuickAdd}
          aria-label="Add Task"
          className="-mt-9 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#B57EDC] text-white shadow-lg hover:bg-[#a46ad8]"
        >
          <Plus className="h-6 w-6" />
        </button>
        <Item id="voice" label="Voice" icon={Mic} onClick={() => alert('Voice capture coming soon!')} />
        <Item id="journal" label="Journal" icon={Notebook} onClick={onOpenJournal} />
      </div>
    </nav>
  );
};

export default BottomNav;
