import React from 'react';
import './StoryPanel.css';

interface StoryPanelProps {
    title: string;
    objective: string;
    quantumConcept: string;
    businessMeaning: string;
}

export const StoryPanel: React.FC<StoryPanelProps> = ({
    title,
    objective,
    quantumConcept,
    businessMeaning
}) => {
    return (
        <div className="story-panel">
            <h2 className="story-title">{title}</h2>

            <div className="concept-badge">
                <span className="concept-label">Quantum Concept:</span>
                <span className="concept-value">{quantumConcept}</span>
            </div>

            <div className="story-content">
                <h3 className="section-heading">Business Context</h3>
                <p className="story-text">{businessMeaning}</p>
            </div>

            <div className="objective-section">
                <h3 className="objective-title">🎯 Your Mission</h3>
                <p className="objective-text">{objective}</p>
            </div>
        </div>
    );
};