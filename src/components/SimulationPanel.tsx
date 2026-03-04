import React from 'react';
import './SimulationPanel.css';
import { SimulationResult } from '../features/quantum/apiTypes';

interface SimulationPanelProps {
    result: SimulationResult | null;
    isRunning: boolean;
    isSolved: boolean;
    marginalProbs?: { prob0: number; prob1: number } | null;
}

export const SimulationPanel: React.FC<SimulationPanelProps> = ({
    result,
    isRunning,
    isSolved,
    marginalProbs
}) => {
    return (
        <div className="simulation-panel">
            <h3 className="simulation-title">📊 Simulation Results</h3>

            <div className="simulation-content">
                {isRunning && (
                    <div className="simulation-loading">
                        <div className="spinner"></div>
                        <p>Running quantum simulation...</p>
                        <p className="loading-detail">Executing circuit on quantum simulator</p>
                    </div>
                )}

                {!isRunning && !result && (
                    <div className="simulation-empty">
                        <div className="empty-icon">🔬</div>
                        <p className="empty-main">No simulation yet</p>
                        <p className="empty-hint">Build a circuit using the drag-and-drop composer above, then click "Run Circuit"</p>
                    </div>
                )}

                {!isRunning && result && (
                    <div className="simulation-results">
                        {isSolved && (
                            <div className="success-banner">
                                🎉 Balanced Route Selection Achieved! 🎉
                                <div className="success-subtitle">Logistics Department Unlocked</div>
                            </div>
                        )}

                        <div className="probability-display">
                            <h4 className="prob-title">Route Evaluation Probabilities</h4>

                            {marginalProbs ? (
                                <>
                                    <div className="probability-text">
                                        <div className="prob-text-item">
                                            <strong>P(Route A) = {marginalProbs.prob0.toFixed(3)}</strong>
                                            <span className="prob-description">Decision qubit measured as |0⟩</span>
                                        </div>
                                        <div className="prob-text-item">
                                            <strong>P(Route B) = {marginalProbs.prob1.toFixed(3)}</strong>
                                            <span className="prob-description">Decision qubit measured as |1⟩</span>
                                        </div>
                                    </div>

                                    <div className="probability-list">
                                        <div className="prob-item">
                                            <div className="prob-header">
                                                <span className="state-label">🚚 Route A (|0⟩)</span>
                                                <span className="prob-percentage">{(marginalProbs.prob0 * 100).toFixed(1)}%</span>
                                            </div>
                                            <div className="prob-bar-container">
                                                <div
                                                    className="prob-bar prob-bar-0"
                                                    style={{ width: `${marginalProbs.prob0 * 100}%` }}
                                                ></div>
                                            </div>
                                        </div>

                                        <div className="prob-item">
                                            <div className="prob-header">
                                                <span className="state-label">🚛 Route B (|1⟩)</span>
                                                <span className="prob-percentage">{(marginalProbs.prob1 * 100).toFixed(1)}%</span>
                                            </div>
                                            <div className="prob-bar-container">
                                                <div
                                                    className="prob-bar prob-bar-1"
                                                    style={{ width: `${marginalProbs.prob1 * 100}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="probability-text">
                                    <p className="prob-note">Marginal probabilities will be computed for the decision qubit after simulation.</p>
                                </div>
                            )}
                        </div>

                        <div className={`result-analysis ${isSolved ? 'success' : 'pending'}`}>
                            <strong>Analysis:</strong>
                            {isSolved ? (
                                <p>✅ Balanced superposition achieved – both routes evaluated equally! Route A and Route B each have approximately 50% probability, demonstrating quantum parallelism for simultaneous route evaluation. Logistics department unlocked!</p>
                            ) : marginalProbs ? (
                                <p>⚠️ Not balanced yet. Your circuit produced Route A = {(marginalProbs.prob0 * 100).toFixed(1)}% and Route B = {(marginalProbs.prob1 * 100).toFixed(1)}%. For a balanced superposition, both routes should have probabilities between 40% and 60%, with a difference ≤ 20%. Try adjusting your circuit to create equal probabilities for both routes.</p>
                            ) : (
                                <p>⚠️ The routes are not balanced. For a balanced superposition, both Route A and Route B should have probabilities between 40% and 60%, with a difference ≤ 20%. Try adding a Hadamard gate to create equal superposition.</p>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};