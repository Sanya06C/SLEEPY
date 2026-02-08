import React, { useEffect, useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from './contexts/ThemeContext';

// Custom theme-responsive tooltip
const CustomTooltip = ({ active, payload, isDark }) => {
    if (active && payload && payload.length) {
        return (
            <div className={`${isDark ? 'bg-[#0a0e1a] border-purple-500/30 shadow-purple-500/20' : 'bg-[#fffbf5] border-amber-300 shadow-amber-300/50'} border rounded-lg p-3 shadow-lg`}>
                <p className={`${isDark ? 'text-purple-400' : 'text-amber-900'} font-semibold mb-1`}>{payload[0].payload.factor}</p>
                <p className={`${isDark ? 'text-white' : 'text-amber-800'} text-sm`}>Value: {payload[0].value}%</p>
            </div>
        );
    }
    return null;
};

const DeclineRadarMeter = () => {
    const [data, setData] = useState([]);
    const { isDark } = useTheme();

    useEffect(() => {
        setData([
            { factor: 'Engagement', value: 42 },
            { factor: 'Reach', value: 35 },
            { factor: 'Retention', value: 52 },
            { factor: 'Growth', value: 48 },
            { factor: 'Virality', value: 38 },
            { factor: 'Freshness', value: 55 },
        ]);
    }, []);

    return (
        <div className="p-0">
            <h3 className={`mb-4 text-lg font-semibold ${isDark ? 'bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent' : 'text-amber-900'}`}>
                Decline Factor Analysis
            </h3>
            <ResponsiveContainer width="100%" height={320}>
                <RadarChart data={data}>
                    <PolarGrid stroke={isDark ? '#374151' : '#d4a574'} strokeOpacity={0.3} />
                    <PolarAngleAxis
                        dataKey="factor"
                        stroke={isDark ? '#9ca3af' : '#92400e'}
                        tick={{ fill: isDark ? '#9ca3af' : '#92400e', fontSize: 12 }}
                    />
                    <PolarRadiusAxis
                        domain={[0, 100]}
                        stroke={isDark ? '#9ca3af' : '#92400e'}
                        tick={{ fill: isDark ? '#9ca3af' : '#92400e' }}
                    />
                    <Radar
                        dataKey="value"
                        stroke="#a78bfa"
                        fill="#a78bfa"
                        fillOpacity={0.6}
                        strokeWidth={2}
                    />
                    <Tooltip content={<CustomTooltip isDark={isDark} />} />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default DeclineRadarMeter;
