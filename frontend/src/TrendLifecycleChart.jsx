import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTheme } from './contexts/ThemeContext';

const data = [
    { x: 1, Emerging: 120, Growing: 450, Peak: 1200, Declining: 1100, Saturation: 380 },
    { x: 2, Emerging: 180, Growing: 580, Peak: 1280, Declining: 920, Saturation: 350 },
    { x: 3, Emerging: 250, Growing: 720, Peak: 1320, Declining: 750, Saturation: 340 },
    { x: 4, Emerging: 320, Growing: 890, Peak: 1300, Declining: 600, Saturation: 335 },
    { x: 5, Emerging: 410, Growing: 1050, Peak: 1250, Declining: 480, Saturation: 330 },
];

// Custom theme-responsive tooltip  
const CustomTooltip = ({ active, payload, label, isDark }) => {
    if (active && payload && payload.length) {
        return (
            <div className={`${isDark ? 'bg-[#0a0e1a] border-blue-500/30 shadow-blue-500/20' : 'bg-[#fffbf5] border-amber-300 shadow-amber-300/50'} border rounded-lg p-3 shadow-lg`}>
                <p className={`${isDark ? 'text-white' : 'text-amber-900'} font-semibold mb-2`}>Period {label}</p>
                {payload.map((entry, index) => (
                    <p key={index} className="text-sm" style={{ color: entry.color }}>
                        {entry.name}: {entry.value}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

const TrendLifecycleChart = () => {
    const { isDark } = useTheme();

    return (
        <div className="p-0">
            <h3 className={`mb-4 text-lg font-semibold ${isDark ? 'bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent' : 'text-amber-900'}`}>
                Trend Lifecycle
            </h3>
            <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorEmerging" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.1} />
                        </linearGradient>
                        <linearGradient id="colorGrowing" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#34d399" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#34d399" stopOpacity={0.1} />
                        </linearGradient>
                        <linearGradient id="colorPeak" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#fbbf24" stopOpacity={0.1} />
                        </linearGradient>
                        <linearGradient id="colorDeclining" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f87171" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#f87171" stopOpacity={0.1} />
                        </linearGradient>
                        <linearGradient id="colorSaturation" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#a78bfa" stopOpacity={0.1} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#d4a574'} opacity={0.3} />
                    <XAxis
                        dataKey="x"
                        stroke={isDark ? '#9ca3af' : '#92400e'}
                        tick={{ fill: isDark ? '#9ca3af' : '#92400e' }}
                    />
                    <YAxis
                        stroke={isDark ? '#9ca3af' : '#92400e'}
                        tick={{ fill: isDark ? '#9ca3af' : '#92400e' }}
                    />
                    <Tooltip content={<CustomTooltip isDark={isDark} />} />
                    <Legend
                        wrapperStyle={{ color: isDark ? '#e5e7eb' : '#78350f' }}
                        iconType="circle"
                    />
                    <Area dataKey="Emerging" stackId="1" stroke="#60a5fa" fill="url(#colorEmerging)" />
                    <Area dataKey="Growing" stackId="1" stroke="#34d399" fill="url(#colorGrowing)" />
                    <Area dataKey="Peak" stackId="1" stroke="#fbbf24" fill="url(#colorPeak)" />
                    <Area dataKey="Declining" stackId="1" stroke="#f87171" fill="url(#colorDeclining)" />
                    <Area dataKey="Saturation" stackId="1" stroke="#a78bfa" fill="url(#colorSaturation)" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TrendLifecycleChart;
