import React, { useEffect, useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip, ResponsiveContainer } from 'recharts';

const DeclineRadarMeter = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        setData([
            { factor: 'Engagement', value: 65 },
            { factor: 'Retention', value: 52 },
            { factor: 'Growth', value: 48 },
            { factor: 'Virality', value: 38 },
            { factor: 'Freshness', value: 55 },
        ]);
    }, []);

    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="mb-4 text-lg font-semibold">Decline Factor Analysis</h3>
            <ResponsiveContainer width="100%" height={320}>
                <RadarChart data={data}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="factor" />
                    <PolarRadiusAxis domain={[0, 100]} />
                    <Radar dataKey="value" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.5} />
                    <Tooltip />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default DeclineRadarMeter;
