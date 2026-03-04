export interface QuantumPuzzle {
    id: string;
    department: string;
    title: string;
    objective: string;
    quantumConcept: string;
    businessMeaning: string;
    hints: string[];
    successCriteria: {
        minProbability?: number;
        maxProbability?: number;
        requiredGates?: string[];
        targetState?: string;
    };
}

export const logisticsPuzzles: QuantumPuzzle[] = [
    {
        id: 'logistics-superposition-1',
        department: 'Logistics',
        title: 'Balanced Route Selection',
        objective: 'Create a circuit that produces an approximately 50/50 probability split between two routes.',
        quantumConcept: 'superposition',
        businessMeaning:
            'In logistics, we often need to evaluate multiple delivery routes simultaneously. ' +
            'Quantum superposition allows us to explore both Route A and Route B in parallel, ' +
            'helping us make faster decisions about optimal paths. A balanced superposition ' +
            'represents equal consideration of both options before measurement (decision-making).',
        hints: [
            'Start with a single qubit initialized to |0⟩ (representing Route A)',
            'Apply a Hadamard (H) gate to create equal superposition',
            'After the H gate, you should see ~50% probability for each route'
        ],
        successCriteria: {
            minProbability: 0.45,
            maxProbability: 0.55,
            requiredGates: ['H'],
            targetState: 'superposition'
        }
    },
    {
        id: 'logistics-entanglement-1',
        department: 'Logistics',
        title: 'Coordinated Warehouse Operations',
        objective: 'Create an entangled state between two warehouses to demonstrate correlated inventory management.',
        quantumConcept: 'entanglement',
        businessMeaning:
            'When two warehouses need to coordinate inventory, quantum entanglement provides ' +
            'a model for understanding correlated states. If Warehouse A has high stock, ' +
            'Warehouse B automatically adjusts its ordering. This Bell state represents ' +
            'perfect correlation between two locations.',
        hints: [
            'Start with two qubits (two warehouses)',
            'Apply Hadamard to the first qubit',
            'Use CNOT to entangle the second qubit with the first',
            'The result should be a Bell state: |00⟩ + |11⟩'
        ],
        successCriteria: {
            requiredGates: ['H', 'CNOT'],
            targetState: 'bell'
        }
    }
];

export const getPuzzleById = (id: string): QuantumPuzzle | undefined => {
    return logisticsPuzzles.find(puzzle => puzzle.id === id);
};