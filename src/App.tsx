import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { HomeDashboard } from './pages/HomeDashboard';
import { LogisticsRoom } from './pages/LogisticsRoom';
import { WarehouseRoom } from './pages/WarehouseRoom';
import { FinanceRoom } from './pages/FinanceRoom';
import { SecurityRoom } from './pages/SecurityRoom';
import { ProductionRoom } from './pages/ProductionRoom';

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/" element={<HomeDashboard />} />
                    <Route path="/logistics" element={<LogisticsRoom />} />
                    <Route path="/warehouse" element={<WarehouseRoom />} />
                    <Route path="/finance" element={<FinanceRoom />} />
                    <Route path="/security" element={<SecurityRoom />} />
                    <Route path="/production" element={<ProductionRoom />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;