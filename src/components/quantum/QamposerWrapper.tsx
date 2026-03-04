import React from 'react';
import { QamposerMicro } from '@qamposer/react';
import './QamposerWrapper.css';

interface QamposerWrapperProps {
    onCircuitChange: (circuit: any) => void;
}

export const QamposerWrapper: React.FC<QamposerWrapperProps> = ({ onCircuitChange }) => {
    return (
        <div className="qamposer-wrapper">
            <QamposerMicro
                onCircuitChange={onCircuitChange}
                showHeader={false}
                defaultTheme="dark"
                config={{
                    maxQubits: 5,
                    maxGates: 50
                }}
            />
        </div>
    );
};