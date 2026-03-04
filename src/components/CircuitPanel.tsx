import React, { useState } from 'react';
import './CircuitPanel.css';

interface CircuitPanelProps {
    onCircuitChange: (circuitPreset: string) => void;
    onRun: () => void;
}

export const CircuitPanel: React.FC<CircuitPanelProps> = ({
    onCircuitChange,
    onRun
}) => {
    const [circuitPreset, setCircuitPreset] = useState<string>('Identity (do nothing)');

    const handlePresetChange = (preset: string) => {
        setCircuitPreset(preset);
        onCircuitChange(preset);
    };

    return (
        <div className="circuit-panel">
            <div className="circuit-header">
                <h3 className="circuit-title">🔬 Quantum Circuit Builder</h3>
                <button className="run-button" onClick={onRun}>
                    ▶️ Run Circuit
                </button>
            </div>

            <div className="circuit-composer">
                <div className="circuit-builder">
                    <div className="preset-selector">
                        <label className="preset-label">
                            Select Circuit Preset:
                        </label>
                        <div className="preset-options">
                            <label className="preset-radio">
                                <input
                                    type="radio"
                                    name="circuit-preset"
                                    value="Identity (do nothing)"
                                    checked={circuitPreset === 'Identity (do nothing)'}
                                    onChange={(e) => handlePresetChange(e.target.value)}
                                />
                                <span className="preset-name">Identity (do nothing)</span>
                                <span className="preset-desc">No gates applied, qubit stays in |0⟩</span>
                            </label>

                            <label className="preset-radio">
                                <input
                                    type="radio"
                                    name="circuit-preset"
                                    value="X on q0"
                                    checked={circuitPreset === 'X on q0'}
                                    onChange={(e) => handlePresetChange(e.target.value)}
                                />
                                <span className="preset-name">X on q0</span>
                                <span className="preset-desc">Bit flip gate, flips |0⟩ to |1⟩</span>
                            </label>

                            <label className="preset-radio">
                                <input
                                    type="radio"
                                    name="circuit-preset"
                                    value="Hadamard on q0"
                                    checked={circuitPreset === 'Hadamard on q0'}
                                    onChange={(e) => handlePresetChange(e.target.value)}
                                />
                                <span className="preset-name">Hadamard on q0</span>
                                <span className="preset-desc">Creates superposition, equal mix of |0⟩ and |1⟩</span>
                            </label>
                        </div>
                    </div>

                    <div className="circuit-display">
                        <h4 className="circuit-display-title">Current Circuit: {circuitPreset}</h4>
                        <div className="mock-circuit">
                            <div className="qubit-line">
                                <span className="qubit-label">q₀ |0⟩</span>
                                <div className="wire">
                                    {circuitPreset === 'Hadamard on q0' && (
                                        <span className="gate-on-wire">H</span>
                                    )}
                                    {circuitPreset === 'X on q0' && (
                                        <span className="gate-on-wire">X</span>
                                    )}
                                    {circuitPreset === 'Identity (do nothing)' && (
                                        <span className="gate-placeholder">—</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="circuit-info">
                        <p className="info-text">
                            <strong>Goal:</strong> Create a balanced superposition with ~50% probability for each state.
                        </p>
                        <p className="info-hint">
                            💡 Select a circuit preset and click "Run Circuit" to test it!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};