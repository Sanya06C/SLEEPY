import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from './contexts/ThemeContext';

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

// Custom theme-responsive tooltip
const CustomTooltip = ({ active, payload, label, isDark }) => {
    if (active && payload && payload.length) {
        return (
            <div className={`${isDark ? 'bg-[#0a0e1a] border-purple-500/30 shadow-purple-500/20' : 'bg-[#fffbf5] border-amber-300 shadow-amber-300/50'} border rounded-lg p-3 shadow-lg`}>
                <p className={`${isDark ? 'text-white' : 'text-amber-900'} font-semibold mb-1`}>Week {label.slice(1)}</p>
                <p className={`${isDark ? 'text-purple-400' : 'text-amber-700'} text-sm`}>Saturation: {payload[0].value}%</p>
            </div>
        );
    }
    return null;
};

const SaturationLayer = () => {
    const { isDark } = useTheme();

    return (
        <div className="p-0">
            <h3 className={`mb-4 text-lg font-semibold ${isDark ? 'bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent' : 'text-amber-900'}`}>
                Saturation Curve
            </h3>
            <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorSat" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#a78bfa" stopOpacity={0.1} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#d4a574'} opacity={0.3} />
                    <XAxis
                        dataKey="time"
                        stroke={isDark ? '#9ca3af' : '#92400e'}
                        tick={{ fill: isDark ? '#9ca3af' : '#92400e' }}
                    />
                    <YAxis
                        domain={[0, 100]}
                        stroke={isDark ? '#9ca3af' : '#92400e'}
                        tick={{ fill: isDark ? '#9ca3af' : '#92400e' }}
                    />
                    <Tooltip content={<CustomTooltip isDark={isDark} />} />
                    <Area
                        type="monotone"
                        dataKey="saturation"
                        stroke="#a78bfa"
                        fill="url(#colorSat)"
                        strokeWidth={2}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SaturationLayer;
