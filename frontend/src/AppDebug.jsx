import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';

// Simple placeholders to test layout integration
const DashboardMock = () => <div className="p-4 text-white">Dashboard Works Inside Layout</div>;

const App = () => {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<DashboardMock />} />
                <Route path="/test" element={<div>Test Route</div>} />
            </Route>
        </Routes>
    );
};

export default App;
