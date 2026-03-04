import React from 'react';
import './HintPanel.css';

interface HintPanelProps {
    hintsUsed: number;
    onUseHint: () => void;
}

const hintMessages = [
    "You need a circuit that doesn't fix a single route, but keeps options open.",
    "Think of a gate that creates a mix of |0⟩ and |1⟩ from |0⟩.",
    "The Hadamard on q0 is the classic way to get a 50/50 distribution."
];

export const HintPanel: React.FC<HintPanelProps> = ({ hintsUsed, onUseHint }) => {
    const maxHints = 3;
    const canRevealMore = hintsUsed < maxHints;

    return (
        <div className="hint-panel">
            <div className="hint-header">
                <h3 className="hint-title">💡 Hints</h3>
                <button
                    className="hint-button"
                    onClick={onUseHint}
                    disabled={!canRevealMore}
                >
                    {canRevealMore
                        ? `Reveal Hint (${hintsUsed}/${maxHints})`
                        : 'No more hints available'}
                </button>
            </div>

            <div className="hint-list">
                {hintsUsed === 0 && (
                    <p className="hint-empty">
                        Click "Reveal Hint" to get help solving this puzzle.
                        <br />
                        <span className="hint-cost">⚠️ Each hint costs 10 points</span>
                    </p>
                )}

                {hintMessages.slice(0, hintsUsed).map((hint, index) => (
                    <div key={index} className="hint-item">
                        <span className="hint-number">Hint {index + 1}:</span>
                        <span className="hint-text">{hint}</span>
                    </div>
                ))}

                {hintsUsed >= maxHints && (
                    <div className="hint-exhausted">
                        <p>🚫 All hints have been revealed.</p>
                        <p className="hint-encouragement">You have all the information you need to solve this puzzle!</p>
                    </div>
                )}
            </div>
        </div>
    );
};