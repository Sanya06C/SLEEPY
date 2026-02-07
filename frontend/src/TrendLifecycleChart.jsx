import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
    { x: 1, Emerging: 120, Growing: 450, Peak: 1200, Declining: 1100, Saturation: 380 },
    { x: 2, Emerging: 180, Growing: 580, Peak: 1280, Declining: 920, Saturation: 350 },
    { x: 3, Emerging: 250, Growing: 720, Peak: 1320, Declining: 750, Saturation: 340 },
    { x: 4, Emerging: 320, Growing: 890, Peak: 1300, Declining: 600, Saturation: 335 },
    { x: 5, Emerging: 410, Growing: 1050, Peak: 1250, Declining: 480, Saturation: 330 },
];

const TrendLifecycleChart = () => {
    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="mb-4 text-lg font-semibold">Trend Lifecycle</h3>
            <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area dataKey="Emerging" stackId="1" fill="#8884d8" />
                    <Area dataKey="Growing" stackId="1" fill="#82ca9d" />
                    <Area dataKey="Peak" stackId="1" fill="#ffc658" />
                    <Area dataKey="Declining" stackId="1" fill="#ff8042" />
                    <Area dataKey="Saturation" stackId="1" fill="#8dd1e1" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TrendLifecycleChart;
