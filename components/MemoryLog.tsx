
import React, { useEffect, useRef } from 'react';
import { Memory } from '../types';
import MemoryCard from './MemoryCard';

interface MemoryLogProps {
  memories: Memory[];
}

const MemoryLog: React.FC<MemoryLogProps> = ({ memories }) => {
  const endOfLogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfLogRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [memories]);

  if (memories.length === 0) {
    return (
      <div className="flex-grow flex items-center justify-center">
        <p className="text-slate-500">The stream of consciousness is empty. Add a memory to begin.</p>
      </div>
    );
  }

  return (
    <div className="flex-grow overflow-y-auto pr-2 space-y-4">
      {memories.map((memory) => (
        <MemoryCard key={memory.id} memory={memory} />
      ))}
      <div ref={endOfLogRef} />
    </div>
  );
};

export default MemoryLog;
