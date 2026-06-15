import React from 'react';
import { QuantumGateType } from '../types/quantum';
import { X, Play, Trash2 } from 'lucide-react';

interface CBProps {
  sequence: QuantumGateType[];
  onRemoveGate: (i: number) => void;
  onClear: () => void;
  onRun: () => void;
  loading: boolean;
}

export const CircuitBuilder: React.FC<CBProps> = ({ sequence, onRemoveGate, onClear, onRun, loading }) => {
  return (
    <div className="bg-card border border-border p-5 rounded-xl w-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-semibold text-white font-mono">CIRCUIT TIMELINE</h3>
        <div className="flex space-x-2">
          <button onClick={onClear} className="flex items-center gap-1 px-3 py-1 bg-zinc-900 border border-border text-xs rounded-lg">
            <Trash2 size={12}/> Clear
          </button>
          <button onClick={onRun} className="flex items-center gap-1 px-3 py-1 bg-indigo-600 text-xs text-white rounded-lg">
            <Play size={12}/> {loading ? 'Running...' : 'Run Qiskit'}
          </button>
        </div>
      </div>
      <div className="relative min-h-[90px] bg-black/30 border border-zinc-800 rounded-xl p-4 flex items-center gap-4">
        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-zinc-700 -translate-y-1/2" />
        <div className="flex items-center gap-4 pl-8 z-10">
          {sequence.map((g, idx) => (
            <div key={idx} className="relative group">
              <div className="w-10 h-10 rounded bg-zinc-800 border border-indigo-500 flex items-center justify-center font-mono font-bold text-white text-sm">{g}</div>
              <button onClick={() => onRemoveGate(idx)} className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-white text-[8px]"><X size={8}/></button>
            </div>
          ))}
          {sequence.length === 0 && <span className="text-zinc-500 text-xs font-mono italic">Click gates below to build pipeline.</span>}
        </div>
      </div>
    </div>
  );
};
