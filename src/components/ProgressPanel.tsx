import React from 'react';
import './ProgressPanel.css';

interface ProgressPanelProps {
    completedLevels: string[];
    totalLevels: number;
    currentLevel: string;
}

export const ProgressPanel: React.FC<ProgressPanelProps> = ({
    completedLevels,
    totalLevels,
    currentLevel
}) => {
    const progress = (completedLevels.length / totalLevels) * 100;

    return (
        <div className="progress-panel">
            <h3 className="progress-title">📈 Progress</h3>

            <div className="progress-stats">
                <div className="stat-item">
                    <span className="stat-label">Completed:</span>
                    <span className="stat-value">{completedLevels.length}/{totalLevels}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Current:</span>
                    <span className="stat-value">{currentLevel}</span>
                </div>
            </div>

            <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${progress}%` }}></div>
            </div>

            <div className="progress-percentage">{Math.round(progress)}% Complete</div>
        </div>
    );
};