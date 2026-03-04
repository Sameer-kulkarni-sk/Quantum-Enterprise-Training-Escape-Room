import { useState } from 'react';
import { SimulationRequest, SimulationResult, CircuitPayload } from './apiTypes';

/**
 * Hook for quantum circuit simulation API
 * 
 * This hook provides a clean interface for simulating quantum circuits.
 * Currently uses a mock implementation, but is designed to easily swap
 * in a real backend API call.
 */
export function useSimulationApi() {
    const [isSimulating, setIsSimulating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    /**
     * Simulate a quantum circuit
     * 
     * @param request - The simulation request containing circuit and shots
     * @returns Promise resolving to simulation results
     */
    const simulate = async (request: SimulationRequest): Promise<SimulationResult> => {
        setIsSimulating(true);
        setError(null);

        try {
            // TODO: Replace this mock implementation with real backend API call
            // Example:
            // const response = await fetch('/api/simulate', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(request)
            // });
            // if (!response.ok) throw new Error('Simulation failed');
            // return await response.json();

            // Mock implementation - analyze circuit to determine behavior
            const result = await mockSimulate(request);

            return result;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Simulation failed';
            setError(errorMessage);
            throw err;
        } finally {
            setIsSimulating(false);
        }
    };

    return {
        simulate,
        isSimulating,
        error
    };
}

/**
 * Mock simulation implementation
 * 
 * This function simulates quantum circuit behavior without a backend.
 * It analyzes the circuit payload to determine what kind of distribution to return.
 * 
 * Replace this with a real API call when backend is ready.
 */
async function mockSimulate(request: SimulationRequest): Promise<SimulationResult> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const { circuit, shots } = request;

    // Analyze circuit to determine behavior
    const hasHadamard = detectHadamardGate(circuit);
    const hasXGate = detectXGate(circuit);
    const hasYGate = detectYGate(circuit);

    // Generate mock results based on circuit analysis
    let counts: { [key: string]: number };

    // Priority: Check for specific gates in order
    // Single-qubit gates without Hadamard should show biased results
    if ((hasXGate || hasYGate) && !hasHadamard) {
        // X or Y gate flips to |1⟩ state - heavily biased toward 1
        const count1 = Math.floor(shots * (0.94 + Math.random() * 0.03)); // 94-97%
        const count0 = shots - count1;
        counts = {
            '0': count0,
            '1': count1
        };
    } else if (hasHadamard) {
        // Hadamard creates superposition - approximately 50/50 split
        const count0 = Math.floor(shots * (0.48 + Math.random() * 0.04)); // 48-52%
        const count1 = shots - count0;
        counts = {
            '0': count0,
            '1': count1
        };
    } else {
        // Identity or no gates - stays in |0⟩ state
        counts = {
            '0': shots,
            '1': 0
        };
    }

    // Calculate probabilities
    const probabilities: { [key: string]: number } = {};
    for (const [bitstring, count] of Object.entries(counts)) {
        probabilities[bitstring] = count / shots;
    }

    return {
        counts,
        probabilities,
        metadata: {
            executionTime: 500,
            backend: 'mock_simulator',
            messages: ['Mock simulation - replace with real backend']
        }
    };
}

/**
 * Detect if circuit contains a Hadamard gate
 */
function detectHadamardGate(circuit: CircuitPayload): boolean {
    // Check QASM code
    if (circuit.qasm) {
        const qasm = circuit.qasm.toLowerCase();
        return qasm.includes('h ') || qasm.includes('h;');
    }

    // Check raw circuit data
    if (circuit.raw) {
        const rawString = JSON.stringify(circuit.raw).toLowerCase();
        return rawString.includes('hadamard') ||
            rawString.includes('"h"') ||
            rawString.includes("'h'");
    }

    return false;
}

/**
 * Detect if circuit contains an X (NOT) gate
 */
function detectXGate(circuit: CircuitPayload): boolean {
    // Check QASM code
    if (circuit.qasm) {
        const qasm = circuit.qasm.toLowerCase();
        return qasm.includes('x ') || qasm.includes('x;');
    }

    // Check raw circuit data
    if (circuit.raw) {
        const rawString = JSON.stringify(circuit.raw).toLowerCase();
        return rawString.includes('"x"') ||
            rawString.includes("'x'") ||
            rawString.includes('pauli-x');
    }

    return false;
}

/**
 * Detect if circuit contains a Y (Pauli-Y) gate
 */
function detectYGate(circuit: CircuitPayload): boolean {
    // Check QASM code
    if (circuit.qasm) {
        const qasm = circuit.qasm.toLowerCase();
        return qasm.includes('y ') || qasm.includes('y;');
    }

    // Check raw circuit data
    if (circuit.raw) {
        const rawString = JSON.stringify(circuit.raw).toLowerCase();
        return rawString.includes('"y"') ||
            rawString.includes("'y'") ||
            rawString.includes('pauli-y');
    }

    return false;
}