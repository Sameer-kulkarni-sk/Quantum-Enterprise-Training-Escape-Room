import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomeDashboard.css';

interface DepartmentTile {
    id: string;
    name: string;
    icon: string;
    description: string;
    route: string;
    color: string;
}

const departments: DepartmentTile[] = [
    {
        id: 'logistics',
        name: 'Logistics',
        icon: '🚚',
        description: 'Optimize delivery routes with quantum superposition',
        route: '/logistics',
        color: '#667eea'
    },
    {
        id: 'warehouse',
        name: 'Warehouse',
        icon: '📦',
        description: 'Track inventory using quantum entanglement',
        route: '/warehouse',
        color: '#f093fb'
    },
    {
        id: 'finance',
        name: 'Finance',
        icon: '💰',
        description: 'Analyze portfolios with quantum parallelism',
        route: '/finance',
        color: '#4facfe'
    },
    {
        id: 'security',
        name: 'Security',
        icon: '🔒',
        description: 'Implement quantum key distribution',
        route: '/security',
        color: '#43e97b'
    },
    {
        id: 'production',
        name: 'Production',
        icon: '⚙️',
        description: 'Quality control with quantum interference',
        route: '/production',
        color: '#fa709a'
    }
];

export const HomeDashboard: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="home-dashboard">
            <div className="dashboard-header">
                <h1 className="dashboard-title">Welcome to the Quantum Enterprise Training</h1>
                <p className="dashboard-subtitle">
                    Select a department to begin your quantum escape room challenge
                </p>
            </div>

            <div className="department-grid">
                {departments.map((dept) => (
                    <div
                        key={dept.id}
                        className="department-tile"
                        style={{ borderColor: dept.color }}
                        onClick={() => navigate(dept.route)}
                    >
                        <div className="tile-icon" style={{ background: dept.color }}>
                            {dept.icon}
                        </div>
                        <h2 className="tile-name">{dept.name}</h2>
                        <p className="tile-description">{dept.description}</p>
                        <button
                            className="tile-button"
                            style={{ background: dept.color }}
                        >
                            Enter Room →
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};