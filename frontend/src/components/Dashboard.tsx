import React, { useState } from 'react';
import { QuantumState, QuantumGateType, HistoryItem } from '../types/quantum';
import { buildQuantumState, INITIAL_STATES, applyGatePure } from '../utils/quantumMath';
import { BlochSphere } from './BlochSphere';
import { StateMetrics } from './StateMetrics';
import { GatePanel } from './GatePanel';
import { CircuitBuilder } from './CircuitBuilder';
import { Zap } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [state, setState] = useState<QuantumState>(
    buildQuantumState(INITIAL_STATES['0'][0], INITIAL_STATES['0'][1])
  );
  const [seq, setSeq] = useState<QuantumGateType[]>([]);
  const [activeExp, setActiveExp] = useState<QuantumGateType | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);

  const handleInit = (b: string) => {
    const v = INITIAL_STATES[b];
    setState(buildQuantumState(v[0], v[1]));
    setSeq([]);
  };

  const handleGate = (g: QuantumGateType) => {
    const next = applyGatePure(g, state);
    setState(next);
    setSeq([...seq, g]);
    setHistory([
      { timestamp: new Date().toLocaleTimeString(), gateApplied: g, state: next },
      ...history.slice(0, 4)
    ]);
  };

  return (
    <div className="min-h-screen bg-background text-zinc-100 flex flex-col">
      <header className="border-b border-border bg-black/50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white"><Zap size={18} /></div>
          <h1 className="text-sm font-bold tracking-wider text-white font-mono">QUANTUM ENGINE MVP</h1>
        </div>
      </header>
      
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-1 lg:col-span-2 space-y-6">
          <div className="bg-card border border-border p-4 rounded-xl flex justify-between items-center">
            <div className="flex gap-1.5">
              {['0', '1', '+', '-'].map(b => (
                <button key={b} onClick={() => handleInit(b)} className="bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded text-xs font-mono">
                  |{b}⟩
                </button>
              ))}
            </div>
            <button 
              onClick={() => {
                const outcome = Math.random() < state.probabilities[0] ? '0' : '1';
                handleInit(outcome);
              }} 
              className="bg-red-900/30 border border-red-800 px-3 py-1.5 rounded text-xs text-red-400 font-mono font-bold"
            >
              COLLAPSE STATE
            </button>
          </div>

          <CircuitBuilder 
            sequence={seq} 
            onRemoveGate={(idx) => {
              const n = [...seq];
              n.splice(idx,1);
              setSeq(n);
              let s = buildQuantumState(INITIAL_STATES['0'][0], INITIAL_STATES['0'][1]);
              n.forEach(g => { s = applyGatePure(g, s); });
              setState(s);
            }} 
            onClear={() => {
              setSeq([]);
              setState(buildQuantumState(INITIAL_STATES['0'][0], INITIAL_STATES['0'][1]));
            }} 
            onRun={async () => {
              setLoading(true);
              try {
                const res = await fetch('http://localhost:8000/api/simulate', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ gates: seq.map(g => ({ type: g })), initial_state: '0' })
                });
                const d = await res.json();
                setState({
                  alpha: { r: d.statevector[0][0], i: d.statevector[0][1] },
                  beta: { r: d.statevector[1][0], i: d.statevector[1][1] },
                  probabilities: [d.probabilities[0], d.probabilities[1]],
                  blochVector: [d.bloch_coordinates[0], d.bloch_coordinates[1], d.bloch_coordinates[2]],
                  diracString: d.dirac_notation
                });
              } catch {
                alert("Backend engine offline. Running on local math matrix fallback.");
              } finally {
                setLoading(false);
              }
            }} 
            loading={loading} 
          />

          <GatePanel onApply={handleGate} active={activeExp} setActive={setActiveExp} />
          <StateMetrics state={state} />
        </div>

        <div className="col-span-1 space-y-6">
          <BlochSphere vector={state.blochVector} />
          <div className="bg-card border border-border p-4 rounded-xl h-[220px] overflow-y-auto space-y-1.5">
            <h4 className="text-xs text-zinc-500 font-bold font-mono uppercase tracking-wider mb-2">Telemetry Streams</h4>
            {history.map((h, i) => (
              <div key={i} className="text-[11px] font-mono bg-black/40 p-2 border border-zinc-800 rounded flex justify-between">
                <span className="text-indigo-400">Apply: {h.gateApplied}</span>
                <span className="text-zinc-400 truncate max-w-[140px]">{h.state.diracString}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
