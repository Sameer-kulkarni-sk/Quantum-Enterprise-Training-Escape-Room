import React from 'react';
import { useNavigate } from 'react-router-dom';

export const SecurityRoom: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div style={{ padding: '2rem' }}>
            <button onClick={() => navigate('/')}>← Back to Dashboard</button>
            <h1>🔒 Security Room</h1>
            <p>Coming soon... This room will follow the same layout as LogisticsRoom.</p>
        </div>
    );
};