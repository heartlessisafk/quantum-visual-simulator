import { Complex, QuantumState, QuantumGateType } from '../types/quantum';
export const addComplex = (c1: Complex, c2: Complex): Complex => ({ r: c1.r + c2.r, i: c1.i + c2.i });
export const multiplyComplex = (c1: Complex, c2: Complex): Complex => ({ r: c1.r * c2.r - c1.i * c2.i, i: c1.r * c2.i + c1.i * c2.r });
export const formatComplex = (c: Complex): string => {
  const r = Math.round(c.r * 100) / 100; const i = Math.round(c.i * 100) / 100;
  if (i === 0) return `${r}`; if (r === 0) return `${i}i`;
  return `(${r}${i >= 0 ? '+' : ''}${i}i)`;
};
export const INITIAL_STATES: Record<string, [Complex, Complex]> = {
  '0': [{ r: 1, i: 0 }, { r: 0, i: 0 }], '1': [{ r: 0, i: 0 }, { r: 1, i: 0 }],
  '+': [{ r: 1/Math.sqrt(2), i: 0 }, { r: 1/Math.sqrt(2), i: 0 }], '-': [{ r: 1/Math.sqrt(2), i: 0 }, { r: -1/Math.sqrt(2), i: 0 }]
};
export const buildQuantumState = (alpha: Complex, beta: Complex): QuantumState => {
  const p0 = alpha.r * alpha.r + alpha.i * alpha.i; const p1 = beta.r * beta.r + beta.i * beta.i;
  return { alpha, beta, probabilities: [p0, p1], blochVector: [2*(alpha.r*beta.r+alpha.i*beta.i), 2*(alpha.r*beta.i-alpha.i*beta.r), (alpha.r**2+alpha.i**2)-(beta.r**2+beta.i**2)], diracString: `${formatComplex(alpha)}|0⟩ + ${formatComplex(beta)}|1⟩` };
};
export const GATE_DEFINITIONS = {
  X: { matrix: [[{r:0,i:0},{r:1,i:0}], [{r:1,i:0},{r:0,i:0}]], axis: 'X-Axis', angle: '180°', description: 'Bit-flip operation.' },
  Y: { matrix: [[{r:0,i:0},{r:0,i:-1}], [{r:0,i:1},{r:0,i:0}]], axis: 'Y-Axis', angle: '180°', description: 'Bit & phase flip.' },
  Z: { matrix: [[{r:1,i:0},{r:0,i:0}], [{r:0,i:0},{r:-1,i:0}]], axis: 'Z-Axis', angle: '180°', description: 'Phase flip.' },
  H: { matrix: [[{r:1/Math.sqrt(2),i:0},{r:1/Math.sqrt(2),i:0}], [{r:1/Math.sqrt(2),i:0},{r:-1/Math.sqrt(2),i:0}]], axis: 'X+Z Axis', angle: '180°', description: 'Superposition.' },
  S: { matrix: [[{r:1,i:0},{r:0,i:0}], [{r:0,i:0},{r:0,i:1}]], axis: 'Z-Axis', angle: '90°', description: 'Phase step.' },
  T: { matrix: [[{r:1,i:0},{r:0,i:0}], [{r:0,i:0},{r:Math.sqrt(2)/2,i:Math.sqrt(2)/2}]], axis: 'Z-Axis', angle: '45°', description: 'Universal step.' }
};
export const applyGatePure = (gateType: QuantumGateType, state: QuantumState): QuantumState => {
  const m = GATE_DEFINITIONS[gateType].matrix;
  return buildQuantumState(addComplex(multiplyComplex(m[0][0], state.alpha), multiplyComplex(m[0][1], state.beta)), addComplex(multiplyComplex(m[1][0], state.alpha), multiplyComplex(m[1][1], state.beta)));
};
