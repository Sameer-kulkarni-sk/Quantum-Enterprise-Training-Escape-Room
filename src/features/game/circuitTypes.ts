// Circuit data structure for quantum gates
export interface Gate {
    type: string;
    qubit: number;
    target?: number;
    params?: number[];
}

export interface CircuitData {
    gates: Gate[];
    qubits: number;
}

// Simulation result from quantum circuit execution
export interface SimulationResult {
    success: boolean;
    probabilities: { [state: string]: number };
    message: string;
    isSolved: boolean;
}

// Mock circuit builder for demonstration
export const createEmptyCircuit = (qubits: number = 2): CircuitData => ({
    gates: [],
    qubits
});

// Mock simulation function (replace with actual Qiskit backend)
export const simulateCircuit = (circuit: CircuitData, targetProbability?: { min: number; max: number }): SimulationResult => {
    // Simple mock: check if circuit has at least one H gate
    const hasHadamard = circuit.gates.some(gate => gate.type === 'H');

    if (!hasHadamard) {
        return {
            success: false,
            probabilities: { '0': 1.0, '1': 0.0 },
            message: 'Circuit executed. Try adding gates to create superposition.',
            isSolved: false
        };
    }

    // Mock balanced superposition result
    const prob0 = 0.48 + Math.random() * 0.04; // Random between 0.48-0.52
    const prob1 = 1 - prob0;

    // Check if probabilities meet target criteria
    const isSolved = targetProbability
        ? prob0 >= targetProbability.min && prob0 <= targetProbability.max
        : false;

    return {
        success: true,
        probabilities: {
            '0': parseFloat(prob0.toFixed(3)),
            '1': parseFloat(prob1.toFixed(3))
        },
        message: isSolved
            ? '🎉 Target achieved! You created a balanced superposition!'
            : 'Circuit executed. Adjust gates to achieve 50/50 probability split.',
        isSolved
    };
};