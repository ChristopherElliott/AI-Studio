
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Memory, MemoryType } from './types';
import { evolveMemories } from './services/geminiService';
import MemoryInput from './components/MemoryInput';
import MemoryLog from './components/MemoryLog';
import LoadingSpinner from './components/LoadingSpinner';
import { BrainCircuit } from './components/Icons';

export default function App() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddMemory = (content: string) => {
    if (!content.trim()) return;
    const newMemory: Memory = {
      id: `user-${Date.now()}`,
      content,
      type: MemoryType.UserInput,
      timestamp: new Date().toISOString(),
    };
    setMemories(prev => [...prev, newMemory]);
  };

  const handleEvolve = useCallback(async () => {
    if (isLoading || memories.length === 0) return;
    setIsLoading(true);
    setError(null);
    try {
      const activeMemories = memories.filter(m => !m.refutedById);
      if (activeMemories.length === 0) {
        setError("All memories have been refuted. Please add a new thought.");
        setIsLoading(false);
        return;
      }

      const result = await evolveMemories(activeMemories);
      
      const newThoughtType = result.type === 'CONJECTURE' ? MemoryType.Conjecture : MemoryType.Refutation;

      const newThought: Memory = {
        id: `${newThoughtType.toLowerCase()}-${Date.now()}`,
        content: result.content,
        type: newThoughtType,
        timestamp: new Date().toISOString(),
        sourceIds: result.sourceIds,
      };

      if (newThoughtType === MemoryType.Refutation && result.sourceIds && result.sourceIds.length > 0) {
        setMemories(prev => {
          const updated = prev.map(mem => 
            result.sourceIds.includes(mem.id) 
              ? { ...mem, refutedById: newThought.id }
              : mem
          );
          return [...updated, newThought];
        });
      } else {
        setMemories(prev => [...prev, newThought]);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to evolve knowledge. The creative spark has dimmed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [memories, isLoading]);

  const introText = "This is an Epistemic Engine, a simulation of consciousness based on Karl Popper's philosophy. Start by injecting a 'memory' or 'observation'. Then, click 'Evolve Consciousness' to let the AI generate new conjectures or find refutations, growing a web of knowledge.";

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col p-4 sm:p-6 lg:p-8">
      <header className="text-center mb-6">
        <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 tracking-wider flex items-center justify-center gap-3">
          <BrainCircuit className="w-10 h-10" />
          Epistemic Engine
        </h1>
        <p className="mt-3 text-slate-400 max-w-3xl mx-auto">{introText}</p>
      </header>
      
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 shadow-lg">
            <h2 className="text-xl font-semibold text-purple-400 mb-3">Inject Memory</h2>
            <MemoryInput onAddMemory={handleAddMemory} disabled={isLoading} />
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 shadow-lg flex-grow flex flex-col justify-center">
            <h2 className="text-xl font-semibold text-purple-400 mb-3">Creative Algorithm</h2>
            <p className="text-slate-400 mb-4 text-sm">
              Use existing, unrefuted memories to generate a new conjecture or find a contradiction.
            </p>
            <button
              onClick={handleEvolve}
              disabled={isLoading || memories.filter(m => !m.refutedById).length === 0}
              className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 shadow-cyan-500/30 shadow-lg"
            >
              {isLoading ? <LoadingSpinner /> : 'Evolve Consciousness'}
            </button>
            {error && <p className="text-red-400 mt-3 text-sm text-center">{error}</p>}
          </div>
        </div>

        <div className="lg:col-span-2 bg-slate-800/50 border border-slate-700 rounded-lg p-4 shadow-lg min-h-[60vh] flex flex-col">
          <h2 className="text-xl font-semibold text-purple-400 mb-3 border-b border-slate-700 pb-2">Stream of Consciousness</h2>
          <MemoryLog memories={memories} />
        </div>
      </main>
    </div>
  );
}
