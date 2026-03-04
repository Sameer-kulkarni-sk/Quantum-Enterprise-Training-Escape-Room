import { useState } from 'react';
import { SimulationRequest, SimulationResult } from './apiTypes';

export const useSimulation = () => {
    const [isSimulating, setIsSimulating] = useState(false);

    const simulate = async (request: SimulationRequest): Promise<SimulationResult> => {
        setIsSimulating(true);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock simulation logic based on circuit preset
        let prob0: number;
        let prob1: number;

        switch (request.preset) {
            case 'Hadamard on q0':
                // Near 50/50 distribution for superposition
                prob0 = 0.48 + Math.random() * 0.08; // Random between 0.48-0.56
                prob1 = 1 - prob0;
                break;

            case 'X on q0':
                // Bit flip: mostly |1⟩
                prob0 = 0.02 + Math.random() * 0.03; // Random between 0.02-0.05
                prob1 = 1 - prob0;
                break;

            case 'Identity (do nothing)':
                // No change: all |0⟩
                prob0 = 1.0;
                prob1 = 0.0;
                break;

            default:
                // Default to identity
                prob0 = 1.0;
                prob1 = 0.0;
        }

        // Generate counts based on probabilities and shots
        const count0 = Math.round(prob0 * request.shots);
        const count1 = request.shots - count0;

        const result: SimulationResult = {
            counts: {
                '0': count0,
                '1': count1
            },
            probabilities: {
                '0': parseFloat(prob0.toFixed(3)),
                '1': parseFloat(prob1.toFixed(3))
            }
        };

        setIsSimulating(false);
        return result;
    };

    return {
        simulate,
        isSimulating
    };
};