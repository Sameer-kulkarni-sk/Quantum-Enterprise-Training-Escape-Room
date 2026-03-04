import React from 'react';
import './Header.css';

interface HeaderProps {
    score: number;
    currentLevel: string;
}

export const Header: React.FC<HeaderProps> = ({ score, currentLevel }) => {
    return (
        <header className="header">
            <div className="header-content">
                <h1 className="header-title">⚛️ Quantum Enterprise Training Escape Room</h1>
                <div className="header-info">
                    <span className="header-level">Level: {currentLevel}</span>
                    <span className="header-score">Score: {score}</span>
                </div>
            </div>
        </header>
    );
};