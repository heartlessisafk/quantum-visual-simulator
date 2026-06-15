export interface Complex { r: number; i: number; }
export type QuantumGateType = 'X' | 'Y' | 'Z' | 'H' | 'S' | 'T';
export interface QuantumState { alpha: Complex; beta: Complex; probabilities: [number, number]; blochVector: [number, number, number]; diracString: string; }
export interface HistoryItem { timestamp: string; gateApplied: QuantumGateType; state: QuantumState; }
