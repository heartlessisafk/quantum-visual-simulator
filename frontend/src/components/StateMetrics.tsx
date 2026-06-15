import React from 'react';
import { QuantumState } from '../types/quantum';

interface StateMetricsProps {
  state: QuantumState;
}

export const StateMetrics: React.FC<StateMetricsProps> = ({ state }) => {
  // Gracefully fallback to 0 if values are temporarily undefined or calculating
  const p0 = state?.probabilities?.[0] ?? 0;
  const p1 = state?.probabilities?.[1] ?? 0;
  
  const p0Percent = (p0 * 100).toFixed(1);
  const p1Percent = (p1 * 100).toFixed(1);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Dirac State Vector Metrics Panel */}
      <div className="bg-card border border-border p-5 rounded-xl">
        <span className="text-xs text-zinc-500 uppercase font-mono tracking-wider block">
          State Vector (Dirac Notation)
        </span>
        <div className="mt-2 text-base font-mono font-bold text-white bg-black/30 p-3 rounded-lg border border-zinc-800 truncate">
          |Ψ⟩ = {state?.diracString || 'Calculating...'}
        </div>
      </div>

      {/* Measurement Probabilities State Bars */}
      <div className="bg-card border border-border p-5 rounded-xl space-y-3">
        <span className="text-xs text-zinc-500 uppercase font-mono tracking-wider block">
          Computational Basis Probabilities
        </span>
        
        {/* State |0⟩ Probability Track */}
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span className="text-blue-400">P(|0⟩)</span>
            <span className="text-zinc-300">{p0Percent}%</span>
          </div>
          <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-blue-500 h-full transition-all duration-300" 
              style={{ width: `${p0Percent}%` }}
            />
          </div>
        </div>

        {/* State |1⟩ Probability Track */}
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span className="text-purple-400">P(|1⟩)</span>
            <span className="text-zinc-300">{p1Percent}%</span>
          </div>
          <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-purple-500 h-full transition-all duration-300" 
              style={{ width: `${p1Percent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
