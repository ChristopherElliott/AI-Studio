
import React, { useState } from 'react';

interface MemoryInputProps {
  onAddMemory: (content: string) => void;
  disabled: boolean;
}

const MemoryInput: React.FC<MemoryInputProps> = ({ onAddMemory, disabled }) => {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddMemory(content);
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="What is your new thought or observation?"
        rows={4}
        disabled={disabled}
        className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-slate-200 placeholder-slate-400 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={disabled || !content.trim()}
        className="bg-purple-600 hover:bg-purple-500 disabled:bg-slate-600 text-white font-bold py-2 px-4 rounded-md transition-colors transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed"
      >
        Add Memory
      </button>
    </form>
  );
};

export default MemoryInput;
