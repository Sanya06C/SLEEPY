import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Simple placeholders to test routing structure
const DashboardMock = () => <div className="p-4 text-white">Dashboard Works</div>;
const LayoutMock = ({ children }) => <div className="p-4 border border-gray-700">{children}</div>;

const App = () => {
    return (
        <div className="bg-gray-900 min-h-screen text-white p-4">
            <h1>App Router Check</h1>
            <Routes>
                <Route path="/" element={<DashboardMock />} />
                <Route path="/test" element={<div>Test Route</div>} />
            </Routes>
        </div>
    );
};

export default App;
