from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

app = FastAPI(title="Quantum Visual Simulator Backend", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

class GateExecution(BaseModel):
    type: str
    target: int = 0

class CircuitSimulationRequest(BaseModel):
    gates: List[GateExecution]
    initial_state: Optional[str] = "0"

class CircuitSimulationResponse(BaseModel):
    statevector: List[List[float]]
    probabilities: List[float]
    bloch_coordinates: List[float]
    dirac_notation: str

def calculate_bloch_coordinates(state_vec: Statevector) -> List[float]:
    data = state_vec.data
    alpha, beta = data[0], data[1]
    x = float(2 * np.real(alpha * np.conj(beta)))
    y = float(2 * np.imag(np.conj(alpha) * beta))
    z = float(np.abs(alpha)**2 - np.abs(beta)**2)
    return [x, y, z]

def generate_dirac_notation(state_vec: Statevector) -> str:
    data = state_vec.data
    alpha, beta = data[0], data[1]
    return f"({np.round(alpha.real,2)}+{np.round(alpha.imag,2)}j)|0⟩ + ({np.round(beta.real,2)}+{np.round(beta.imag,2)}j)|1⟩"

@app.post("/api/simulate", response_model=CircuitSimulationResponse)
async def simulate_circuit(request: CircuitSimulationRequest):
    try:
        circuit = QuantumCircuit(1)
        if request.initial_state == "1": circuit.x(0)
        elif request.initial_state == "+": circuit.h(0)
        elif request.initial_state == "-": circuit.x(0); circuit.h(0)
        for gate in request.gates:
            g = gate.type.upper()
            if g == "X": circuit.x(0)
            elif g == "Y": circuit.y(0)
            elif g == "Z": circuit.z(0)
            elif g == "H": circuit.h(0)
            elif g == "S": circuit.s(0)
            elif g == "T": circuit.t(0)
        state = Statevector.from_instruction(circuit)
        return CircuitSimulationResponse(
            statevector=[[float(v.real), float(v.imag)] for v in state.data],
            probabilities=[float(p) for p in state.probabilities()],
            bloch_coordinates=calculate_bloch_coordinates(state),
            dirac_notation=generate_dirac_notation(state)
        )
    except Exception as e: raise HTTPException(status_code=500, detail=str(e))
