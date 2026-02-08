import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import MagicBento from '../components/MagicBento';
import DeclineRadarMeter from '../DeclineRadarMeter';
import SaturationLayer from '../SaturationLayer';
import TrendLifecycleChart from '../TrendLifecycleChart';
import WhatIfSimulator from '../WhatIfSimulator';

const Dashboard = () => {
    const { isDark } = useTheme();

    // Four KPI cards with Bento styling
    const kpiCards = [
        {
            title: '128',
            description: 'Active Trends',
            label: 'Trends',
            children: (
                <div className="mt-auto">
                    <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full">+12%</span>
                </div>
            )
        },
        {
            title: '64%',
            description: 'Engagement Rate',
            label: 'Engagement',
            children: (
                <div className="mt-auto">
                    <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full">+5%</span>
                </div>
            )
        },
        {
            title: '22%',
            description: 'Decline Risk',
            label: 'Risk',
            children: (
                <div className="mt-auto">
                    <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full">-3%</span>
                </div>
            )
        },
        {
            title: '78%',
            description: 'Saturation Level',
            label: 'Saturation',
            children: (
                <div className="mt-auto">
                    <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full">+8%</span>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6">
            {/* Top KPI Cards - Bento Styled */}
            <div className="w-full">
                <style>
                    {`
                        .kpi-bento-wrapper .bento-section {
                            display: grid;
                            grid-template-columns: repeat(4, 1fr);
                            gap: 1.5rem;
                            width: 100%;
                        }
                        
                        @media (max-width: 1024px) {
                            .kpi-bento-wrapper .bento-section {
                                grid-template-columns: repeat(2, 1fr);
                            }
                        }
                        
                        @media (max-width: 640px) {
                            .kpi-bento-wrapper .bento-section {
                                grid-template-columns: 1fr;
                            }
                        }
                        
                        .kpi-bento-wrapper .card {
                            min-height: 150px;
                            max-height: 170px;
                        }
                        
                        .kpi-bento-wrapper .card__title {
                            font-size: 2rem;
                            font-weight: 700;
                            background: linear-gradient(to right, #60a5fa, #a78bfa);
                            -webkit-background-clip: text;
                            background-clip: text;
                            color: transparent;
                        }
                        
                        .kpi-bento-wrapper .card__description {
                            opacity: 0.7;
                            font-size: 0.875rem;
                        }
                        
                        .kpi-bento-wrapper .card__label {
                            font-size: 0.75rem;
                            text-transform: uppercase;
                            letter-spacing: 0.05em;
                        }
                    `}
                </style>

                <div className="kpi-bento-wrapper">
                    <MagicBento
                        cards={kpiCards}
                        enableStars={true}
                        enableSpotlight={true}
                        enableBorderGlow={true}
                        enableTilt={false}
                        clickEffect={true}
                        enableMagnetism={true}
                        glowColor="99, 102, 241"
                        spotlightRadius={200}
                        particleCount={8}
                    />
                </div>
            </div>

            {/* Original Layout - Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div
                    className="border border-amber-200 dark:border-blue-900/30 rounded-2xl p-6 shadow-lg hover:shadow-amber-200/30 dark:hover:shadow-blue-900/20 transition-all duration-300"
                    style={{ backgroundColor: isDark ? '#0a0e1a' : '#fffbf5' }}
                >
                    <TrendLifecycleChart key={isDark ? 'dark' : 'light'} />
                </div>
                <div
                    className="border border-amber-200 dark:border-blue-900/30 rounded-2xl p-6 shadow-lg hover:shadow-amber-200/30 dark:hover:shadow-blue-900/20 transition-all duration-300"
                    style={{ backgroundColor: isDark ? '#0a0e1a' : '#fffbf5' }}
                >
                    <DeclineRadarMeter key={isDark ? 'dark' : 'light'} />
                </div>
            </div>

            {/* Original Layout - Analysis Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div
                    className="border border-amber-200 dark:border-blue-900/30 rounded-2xl p-6 shadow-lg hover:shadow-amber-200/30 dark:hover:shadow-blue-900/20 transition-all duration-300"
                    style={{ backgroundColor: isDark ? '#0a0e1a' : '#fffbf5' }}
                >
                    <SaturationLayer key={isDark ? 'dark' : 'light'} />
                </div>
                <div
                    className="border border-amber-200 dark:border-blue-900/30 rounded-2xl p-6 shadow-lg hover:shadow-amber-200/30 dark:hover:shadow-blue-900/20 transition-all duration-300"
                    style={{ backgroundColor: isDark ? '#0a0e1a' : '#fffbf5' }}
                >
                    <WhatIfSimulator key={isDark ? 'dark' : 'light'} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
