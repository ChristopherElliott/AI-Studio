
import React from 'react';
import { Memory, MemoryType } from '../types';
import { UserIcon, LightbulbIcon, RefuteIcon } from './Icons';

interface MemoryCardProps {
  memory: Memory;
}

const ICONS: Record<MemoryType, JSX.Element> = {
  [MemoryType.UserInput]: <UserIcon className="w-5 h-5" />,
  [MemoryType.Conjecture]: <LightbulbIcon className="w-5 h-5" />,
  [MemoryType.Refutation]: <RefuteIcon className="w-5 h-5" />,
};

const TYPE_STYLES: Record<MemoryType, { border: string; text: string; name: string }> = {
  [MemoryType.UserInput]: { border: 'border-blue-500', text: 'text-blue-400', name: 'Observation' },
  [MemoryType.Conjecture]: { border: 'border-purple-500', text: 'text-purple-400', name: 'Conjecture' },
  [MemoryType.Refutation]: { border: 'border-red-500', text: 'text-red-400', name: 'Refutation' },
};

const MemoryCard: React.FC<MemoryCardProps> = ({ memory }) => {
  const { type, content, timestamp, refutedById, sourceIds, id } = memory;
  const styles = TYPE_STYLES[type];
  const isRefuted = !!refutedById;

  return (
    <div
      className={`
        bg-slate-800 p-4 rounded-lg border-l-4 transition-all duration-300
        ${isRefuted ? 'border-slate-600 opacity-50' : styles.border}
      `}
    >
      <div className="flex justify-between items-center mb-2">
        <div className={`flex items-center gap-2 font-bold text-lg ${isRefuted ? 'text-slate-500' : styles.text}`}>
          {ICONS[type]}
          <span>{styles.name}</span>
        </div>
        <span className="text-xs text-slate-500">{new Date(timestamp).toLocaleTimeString()}</span>
      </div>
      <p className={`text-slate-300 whitespace-pre-wrap ${isRefuted ? 'line-through' : ''}`}>
        {content}
      </p>
      <div className="text-xs text-slate-500 mt-3 pt-2 border-t border-slate-700/50 flex justify-between items-center">
        <span>ID: {id.split('-')[0]}-{id.split('-')[1].slice(-4)}</span>
        {sourceIds && sourceIds.length > 0 && (
          <span title={sourceIds.join(', ')}>
            Sources: {sourceIds.map(sid => `${sid.split('-')[0]}-${sid.split('-')[1].slice(-4)}`).join(', ')}
          </span>
        )}
      </div>
    </div>
  );
};

export default MemoryCard;
