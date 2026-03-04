export interface Circuit {
    gates: Gate[];
    qubits: number;
}

export interface Gate {
    type: string;
    qubit: number;
    target?: number;
    params?: number[];
}

export interface Level {
    id: string;
    department: string;
    title: string;
    story: string;
    objective: string;
    hints: string[];
    targetCircuit?: Circuit;
    successCriteria: {
        minGates?: number;
        maxGates?: number;
        requiredGates?: string[];
    };
}

export interface GameState {
    currentLevel: string;
    completedLevels: string[];
    currentCircuit: Circuit | null;
    hintsUsed: number;
    score: number;
}

export interface SimulationResult {
    success: boolean;
    output: string;
    statevector?: number[];
    message: string;
}