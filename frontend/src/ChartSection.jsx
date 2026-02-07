import React from 'react';
import KPICard from './KPICard';
import DeclineRadarMeter from './DeclineRadarMeter';
import SaturationLayer from './SaturationLayer';
import TrendLifecycleChart from './TrendLifecycleChart';
import WhatIfSimulator from './WhatIfSimulator';

const ChartSection = () => {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <KPICard title="Active Trends" value="128" change="+12%" positive />
                <KPICard title="Engagement Rate" value="64%" change="+5%" positive />
                <KPICard title="Decline Risk" value="22%" change="-3%" positive={false} />
                <KPICard title="Saturation Level" value="78%" change="+8%" positive />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TrendLifecycleChart />
                <DeclineRadarMeter />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SaturationLayer />
                <WhatIfSimulator />
            </div>
        </div>
    );
};

export default ChartSection;
