import { Level } from './types';

export const levels: Record<string, Level> = {
    logistics_1: {
        id: 'logistics_1',
        department: 'Logistics',
        title: 'Route Optimization',
        story: 'The logistics department needs to optimize delivery routes. Use quantum superposition to explore multiple paths simultaneously.',
        objective: 'Create a circuit that puts a qubit in superposition using a Hadamard gate.',
        hints: [
            'Start with a single qubit in state |0⟩',
            'Apply a Hadamard gate to create superposition',
            'The result should be an equal probability of |0⟩ and |1⟩'
        ],
        successCriteria: {
            minGates: 1,
            requiredGates: ['H']
        }
    },
    warehouse_1: {
        id: 'warehouse_1',
        department: 'Warehouse',
        title: 'Inventory Entanglement',
        story: 'Track correlated inventory items across warehouses using quantum entanglement.',
        objective: 'Create an entangled Bell state between two qubits.',
        hints: [
            'Start with two qubits',
            'Apply Hadamard to the first qubit',
            'Use a CNOT gate to entangle them'
        ],
        successCriteria: {
            minGates: 2,
            requiredGates: ['H', 'CNOT']
        }
    },
    finance_1: {
        id: 'finance_1',
        department: 'Finance',
        title: 'Portfolio Analysis',
        story: 'Analyze multiple investment scenarios simultaneously using quantum parallelism.',
        objective: 'Create a 3-qubit superposition state.',
        hints: [
            'Use Hadamard gates on multiple qubits',
            'Each qubit represents a different investment option'
        ],
        successCriteria: {
            minGates: 3,
            requiredGates: ['H']
        }
    },
    security_1: {
        id: 'security_1',
        department: 'Security',
        title: 'Quantum Key Distribution',
        story: 'Implement a basic quantum key distribution protocol for secure communications.',
        objective: 'Create a random bit using quantum measurement.',
        hints: [
            'Use superposition to create randomness',
            'Measurement collapses the state'
        ],
        successCriteria: {
            minGates: 1,
            requiredGates: ['H']
        }
    },
    production_1: {
        id: 'production_1',
        department: 'Production',
        title: 'Quality Control',
        story: 'Use quantum interference to detect defects in the production line.',
        objective: 'Create an interference pattern using multiple gates.',
        hints: [
            'Combine Hadamard gates with phase gates',
            'Interference can amplify or cancel probabilities'
        ],
        successCriteria: {
            minGates: 2
        }
    }
};