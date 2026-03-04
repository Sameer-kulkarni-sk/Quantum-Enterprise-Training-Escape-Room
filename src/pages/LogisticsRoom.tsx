import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LogisticsRoom.css';
import { Header } from '../components/Header';
import { StoryPanel } from '../components/StoryPanel';
import { QamposerWrapper } from '../components/quantum/QamposerWrapper';
import { SimulationPanel } from '../components/SimulationPanel';
import { HintPanel } from '../components/HintPanel';
import { ProgressPanel } from '../components/ProgressPanel';
import { useSimulationApi } from '../features/quantum/useSimulationApi';
import { CircuitPayload, SimulationResult } from '../features/quantum/apiTypes';
import { isBalancedSuperposition, computeMarginalProbabilities } from '../features/game/checks';

export const LogisticsRoom: React.FC = () => {
    const navigate = useNavigate();
    const { simulate, isSimulating } = useSimulationApi();

    // Puzzle configuration
    const puzzleConfig = {
        // Which qubit represents the route decision (0-based index)
        decisionQubitIndex: 0,

        // Puzzle metadata
        title: 'Balanced Route Selection',
        objective: 'Create a circuit that produces an approximately 50/50 probability split between two routes.',
        quantumConcept: 'Superposition',
        businessMeaning:
            'In logistics, we often need to evaluate multiple delivery routes simultaneously. ' +
            'Quantum superposition allows us to explore both Route A and Route B in parallel, ' +
            'helping us make faster decisions about optimal paths. A balanced superposition ' +
            'represents equal consideration of both options before measurement (decision-making).'
    };

    // Game state
    const [circuitPayload, setCircuitPayload] = useState<CircuitPayload | null>(null);
    const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
    const [marginalProbs, setMarginalProbs] = useState<{ prob0: number; prob1: number } | null>(null);
    const [isSolved, setIsSolved] = useState(false);
    const [hintsUsed, setHintsUsed] = useState(0);
    const [score, setScore] = useState(0);
    const [completedCount, setCompletedCount] = useState(0);

    const totalLevels = 5;

    /**
     * Handle circuit changes from the composer
     * Store the circuit as a CircuitPayload
     */
    const handleCircuitChange = (circuit: any) => {
        // Convert composer output to CircuitPayload
        const payload: CircuitPayload = {
            raw: circuit,
            qasm: circuit?.qasm || undefined,
            numQubits: circuit?.numQubits || 2,
            metadata: {
                timestamp: new Date().toISOString()
            }
        };

        setCircuitPayload(payload);
        // Clear previous results when circuit changes
        setSimulationResult(null);
    };

    /**
     * Run the circuit simulation
     */
    const handleRun = async () => {
        if (!circuitPayload) {
            alert('Please build a circuit first using the composer above!');
            return;
        }

        try {
            // Build simulation request with the circuit payload
            const result = await simulate({
                circuit: circuitPayload,
                shots: 1024
            });

            setSimulationResult(result);

            // Compute marginal probabilities for the decision qubit
            const marginals = computeMarginalProbabilities(result, puzzleConfig.decisionQubitIndex);
            setMarginalProbs(marginals);

            // Check success condition using the pure function
            // This checks if the decision qubit shows balanced superposition
            // regardless of the specific gate sequence used
            const puzzleSolved = isBalancedSuperposition(result, puzzleConfig.decisionQubitIndex);

            // Award points only on first solve (track with completedCount)
            const wasAlreadySolved = completedCount > 0;
            if (puzzleSolved && !wasAlreadySolved) {
                // First time solving - award points and mark as completed
                setCompletedCount(1);
                const bonusPoints = 50;
                setScore(score + bonusPoints);
            }

            // ALWAYS update isSolved to reflect current circuit state
            // This ensures the UI shows success/failure based on the current result,
            // not past results (prevents "sticky" success state)
            setIsSolved(puzzleSolved);
        } catch (error) {
            console.error('Simulation error:', error);
            alert('Simulation failed. Please try again.');
        }
    };

    const handleUseHint = () => {
        if (hintsUsed < 3) {
            setHintsUsed(hintsUsed + 1);
            const penalty = 10;
            setScore(Math.max(0, score - penalty));
        }
    };

    const progressPercentage = (completedCount / totalLevels) * 100;

    return (
        <div className="logistics-room">
            <Header score={score} currentLevel={puzzleConfig.title} />

            <div className="room-content">
                <button className="back-button" onClick={() => navigate('/')}>
                    ← Back to Dashboard
                </button>

                {isSolved && (
                    <div className="success-message">
                        <h2>🎉 Balanced Route Selection Achieved!</h2>
                        <p>Logistics Department Unlocked</p>
                        <p className="score-display">Score: {score} points</p>
                    </div>
                )}

                <div className="main-grid">
                    <div className="story-column">
                        <StoryPanel
                            title={puzzleConfig.title}
                            objective={puzzleConfig.objective}
                            quantumConcept={puzzleConfig.quantumConcept}
                            businessMeaning={puzzleConfig.businessMeaning}
                        />
                    </div>

                    <div className="circuit-column">
                        <div className="circuit-panel-wrapper">
                            <div className="circuit-panel-header">
                                <h3 className="circuit-panel-title">🔬 Quantum Circuit Builder</h3>
                                <button
                                    className="run-circuit-button"
                                    onClick={handleRun}
                                    disabled={isSimulating}
                                >
                                    {isSimulating ? '⏳ Running...' : '▶️ Run Circuit'}
                                </button>
                            </div>
                            <QamposerWrapper onCircuitChange={handleCircuitChange} />
                        </div>
                    </div>

                    <div className="simulation-column">
                        <SimulationPanel
                            result={simulationResult}
                            isRunning={isSimulating}
                            isSolved={isSolved}
                            marginalProbs={marginalProbs}
                        />
                    </div>
                </div>

                <div className="bottom-grid">
                    <div className="hint-column">
                        <HintPanel
                            hintsUsed={hintsUsed}
                            onUseHint={handleUseHint}
                        />
                    </div>

                    <div className="progress-column">
                        <ProgressPanel
                            completedLevels={isSolved ? ['logistics_1'] : []}
                            totalLevels={totalLevels}
                            currentLevel="logistics_1"
                        />
                        <div className="progress-stats-extra">
                            <div className="stat-box">
                                <span className="stat-label">Completed:</span>
                                <span className="stat-value">{completedCount} / {totalLevels}</span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-label">Score:</span>
                                <span className="stat-value">{score}</span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-label">Progress:</span>
                                <span className="stat-value">{progressPercentage.toFixed(0)}%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};