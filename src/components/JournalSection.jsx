import React, { useState } from 'react';
import { Notebook, Tag } from 'lucide-react';

const JournalSection = ({ onSaveEntry }) => {
  const [text, setText] = useState('');
  const [tag, setTag] = useState('Day Summary');

  const handleSave = () => {
    if (!text.trim()) return;
    onSaveEntry({ id: crypto.randomUUID(), text, tag, date: new Date().toISOString() });
    setText('');
  };

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <Notebook className="h-5 w-5 text-[#B57EDC]" />
        <h3 className="text-lg font-semibold text-gray-900">Journaling</h3>
      </div>
      <div className="mb-3 flex items-center gap-2 text-sm text-gray-600">
        <Tag className="h-4 w-4" />
        <select
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          className="rounded-md border border-gray-200 bg-white px-2 py-1 text-sm text-gray-700 focus:outline-none"
        >
          <option>Day Summary</option>
          <option>Memory Exercise</option>
          <option>Gratitude</option>
          <option>Ideas</option>
        </select>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your thoughts, reflections, or memory practice..."
        className="h-32 w-full resize-none rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm text-gray-800 focus:bg-white focus:outline-none"
      />
      <div className="mt-3 flex justify-end">
        <button
          onClick={handleSave}
          className="rounded-full bg-[#B57EDC] px-4 py-2 text-sm font-medium text-white shadow hover:bg-[#a46ad8]"
        >
          Save Entry
        </button>
      </div>
    </section>
  );
};

export default JournalSection;
