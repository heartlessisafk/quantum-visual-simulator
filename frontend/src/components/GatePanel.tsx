import React from 'react';
import { QuantumGateType } from '../types/quantum';
import { GATE_DEFINITIONS } from '../utils/quantumMath';

interface GPProps {
  onApply: (g: QuantumGateType) => void;
  active: QuantumGateType | null;
  setActive: (g: QuantumGateType) => void;
}

export const GatePanel: React.FC<GPProps> = ({ onApply, active, setActive }) => {
  return (
    <div className="bg-card border border-border p-5 rounded-xl">
      <h3 className="text-sm font-semibold text-white mb-3 font-mono">QUANTUM GATE OPERATORS</h3>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {(Object.keys(GATE_DEFINITIONS) as QuantumGateType[]).map((g) => (
          <button 
            key={g} 
            onClick={() => { onApply(g); setActive(g); }} 
            className={`p-3 rounded-lg font-mono font-bold text-base border ${active === g ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300' : 'bg-zinc-900 border-zinc-800 text-zinc-100'}`}
          >
            {g}
          </button>
        ))}
      </div>
      {active && (
        <div className="mt-3 p-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-xs">
          <p className="text-indigo-400 font-mono font-bold">Rotation: {GATE_DEFINITIONS[active].angle} on {GATE_DEFINITIONS[active].axis}</p>
          <p className="text-zinc-400 mt-0.5">{GATE_DEFINITIONS[active].description}</p>
        </div>
      )}
    </div>
  );
};
