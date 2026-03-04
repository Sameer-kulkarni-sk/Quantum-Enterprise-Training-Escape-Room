import { SimulationResult } from '../quantum/apiTypes';

/**
 * Game puzzle success condition checks
 * 
 * These pure functions evaluate whether a simulation result
 * satisfies the success criteria for various puzzles.
 */

/**
 * Check if the simulation result shows a balanced superposition for a specific qubit
 *
 * This function computes the marginal probabilities for a decision qubit by summing
 * over all measurement bitstrings. It does NOT depend on specific gate patterns,
 * only on the measured statistics.
 *
 * Success criteria:
 * - Marginal probability of qubit being 0 is between 40% and 60%
 * - Marginal probability of qubit being 1 is between 40% and 60%
 * - Difference between probabilities is at most 20%
 *
 * This allows any circuit that produces balanced superposition to succeed,
 * not just the canonical Hadamard solution.
 *
 * @param result - The simulation result with measurement probabilities
 * @param decisionQubitIndex - The index of the qubit representing the decision (0-based)
 * @returns true if the decision qubit shows balanced superposition
 */
export function isBalancedSuperposition(
    result: SimulationResult,
    decisionQubitIndex: number = 0
): boolean {
    // Compute marginal probabilities for the decision qubit
    const marginals = computeMarginalProbabilities(result, decisionQubitIndex);

    const prob0 = marginals.prob0;
    const prob1 = marginals.prob1;

    // Check if both probabilities are in the 40-60% range
    const inRange = prob0 >= 0.4 && prob0 <= 0.6 &&
        prob1 >= 0.4 && prob1 <= 0.6;

    // Check if the difference is at most 20%
    const difference = Math.abs(prob0 - prob1);
    const smallDifference = difference <= 0.2;

    return inRange && smallDifference;
}

/**
 * Compute marginal probabilities for a specific qubit
 *
 * Sums over all bitstrings to get the probability that the specified qubit
 * is measured as 0 or 1, regardless of other qubits' states.
 *
 * @param result - The simulation result with measurement probabilities
 * @param qubitIndex - The index of the qubit (0-based, from right in bitstring)
 * @returns Object with prob0 and prob1 for the specified qubit
 */
export function computeMarginalProbabilities(
    result: SimulationResult,
    qubitIndex: number
): { prob0: number; prob1: number } {
    let prob0 = 0;
    let prob1 = 0;

    // Sum probabilities over all bitstrings
    for (const [bitstring, probability] of Object.entries(result.probabilities)) {
        // Bitstrings are typically in big-endian format (leftmost = qubit n-1)
        // We need to check the bit at position qubitIndex from the right
        const bitPosition = bitstring.length - 1 - qubitIndex;

        if (bitPosition >= 0 && bitPosition < bitstring.length) {
            const bit = bitstring[bitPosition];

            if (bit === '0') {
                prob0 += probability;
            } else if (bit === '1') {
                prob1 += probability;
            }
        }
    }

    return { prob0, prob1 };
}

/**
 * Check if the simulation result shows a bit flip (X gate)
 * 
 * Success criteria:
 * - Probability of |1⟩ is at least 90%
 * 
 * @param result - The simulation result to check
 * @returns true if the result shows a bit flip
 */
export function isBitFlip(result: SimulationResult): boolean {
    const prob1 = result.probabilities['1'] ?? 0;
    return prob1 >= 0.9;
}

/**
 * Check if the simulation result shows the ground state (no gates)
 * 
 * Success criteria:
 * - Probability of |0⟩ is at least 95%
 * 
 * @param result - The simulation result to check
 * @returns true if the result shows ground state
 */
export function isGroundState(result: SimulationResult): boolean {
    const prob0 = result.probabilities['0'] ?? 0;
    return prob0 >= 0.95;
}

/**
 * Check if the simulation result shows entanglement (Bell state)
 * 
 * Success criteria:
 * - Only |00⟩ and |11⟩ states have significant probability
 * - Combined probability of |00⟩ and |11⟩ is at least 90%
 * - Each has probability between 35% and 65%
 * 
 * @param result - The simulation result to check
 * @returns true if the result shows entanglement
 */
export function isBellState(result: SimulationResult): boolean {
    const prob00 = result.probabilities['00'] ?? 0;
    const prob11 = result.probabilities['11'] ?? 0;
    const prob01 = result.probabilities['01'] ?? 0;
    const prob10 = result.probabilities['10'] ?? 0;

    // Check if |00⟩ and |11⟩ dominate
    const combinedProb = prob00 + prob11;
    const otherProb = prob01 + prob10;

    const dominates = combinedProb >= 0.9 && otherProb <= 0.1;

    // Check if |00⟩ and |11⟩ are roughly equal
    const balanced = prob00 >= 0.35 && prob00 <= 0.65 &&
        prob11 >= 0.35 && prob11 <= 0.65;

    return dominates && balanced;
}

/**
 * Check if the simulation result matches a specific probability distribution
 * 
 * @param result - The simulation result to check
 * @param targetProbs - Target probability distribution
 * @param tolerance - Allowed deviation from target (default: 0.1)
 * @returns true if the result matches the target distribution
 */
export function matchesProbabilityDistribution(
    result: SimulationResult,
    targetProbs: { [bitstring: string]: number },
    tolerance: number = 0.1
): boolean {
    for (const [bitstring, targetProb] of Object.entries(targetProbs)) {
        const actualProb = result.probabilities[bitstring] ?? 0;
        const difference = Math.abs(actualProb - targetProb);

        if (difference > tolerance) {
            return false;
        }
    }

    return true;
}

/**
 * Get a human-readable description of the quantum state
 * 
 * @param result - The simulation result to describe
 * @returns A description of the quantum state
 */
export function describeQuantumState(result: SimulationResult): string {
    if (isGroundState(result)) {
        return 'Ground state |0⟩';
    }

    if (isBitFlip(result)) {
        return 'Excited state |1⟩ (bit flip)';
    }

    if (isBalancedSuperposition(result)) {
        return 'Balanced superposition (|0⟩ + |1⟩)/√2';
    }

    if (isBellState(result)) {
        return 'Bell state (entangled)';
    }

    // Generic description
    const entries = Object.entries(result.probabilities)
        .filter(([_, prob]) => prob > 0.01)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);

    if (entries.length === 0) {
        return 'Unknown state';
    }

    const descriptions = entries.map(([bitstring, prob]) =>
        `|${bitstring}⟩: ${(prob * 100).toFixed(1)}%`
    );

    return descriptions.join(', ');
}