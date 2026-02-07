import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { time: 'W1', saturation: 15 },
    { time: 'W2', saturation: 28 },
    { time: 'W3', saturation: 42 },
    { time: 'W4', saturation: 58 },
    { time: 'W5', saturation: 71 },
    { time: 'W6', saturation: 82 },
    { time: 'W7', saturation: 88 },
    { time: 'W8', saturation: 92 },
];

const SaturationLayer = () => {
    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="mb-4 text-lg font-semibold">Saturation Curve</h3>
            <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Area type="monotone" dataKey="saturation" stroke="#7c3aed" fill="#ddd6fe" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SaturationLayer;
