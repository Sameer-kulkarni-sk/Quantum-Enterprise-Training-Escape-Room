/**
 * API Types for Quantum Circuit Simulation
 * 
 * These types define the contract between the frontend and backend.
 * When integrating with a real Python + Qiskit backend, these types
 * should match the backend's API schema.
 */

/**
 * Circuit payload sent to the backend for simulation.
 * Contains the circuit representation in various formats.
 */
export interface CircuitPayload {
    /** OpenQASM 2.0 code representation of the circuit */
    qasm?: string;

    /** Raw circuit data from the composer (JSON format) */
    raw?: any;

    /** Number of qubits in the circuit */
    numQubits?: number;

    /** Optional circuit metadata */
    metadata?: {
        name?: string;
        description?: string;
        [key: string]: any;
    };
}

/**
 * Request payload for circuit simulation
 */
export interface SimulationRequest {
    /** The quantum circuit to simulate */
    circuit: CircuitPayload;

    /** Number of measurement shots (default: 1024) */
    shots: number;

    /** Optional simulation backend configuration */
    backend?: {
        /** Backend type: 'qasm_simulator', 'statevector_simulator', etc. */
        type?: string;

        /** Additional backend options */
        options?: Record<string, any>;
    };
}

/**
 * Result from circuit simulation
 */
export interface SimulationResult {
    /** Raw measurement counts for each bitstring */
    counts: { [bitstring: string]: number };

    /** Normalized probabilities for each bitstring */
    probabilities: { [bitstring: string]: number };

    /** Optional metadata about the simulation */
    metadata?: {
        /** Time taken for simulation (ms) */
        executionTime?: number;

        /** Backend used for simulation */
        backend?: string;

        /** Any warnings or messages */
        messages?: string[];

        [key: string]: any;
    };
}

/**
 * Error response from simulation API
 */
export interface SimulationError {
    /** Error message */
    message: string;

    /** Error code */
    code?: string;

    /** Additional error details */
    details?: any;
}