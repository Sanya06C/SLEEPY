import React, { useState } from 'react';
import { useTheme } from './contexts/ThemeContext';

const WhatIfSimulator = () => {
    const [a, sa] = useState(50);
    const [b, sb] = useState(50);
    const [c, sc] = useState(50);
    const [d, sd] = useState(50);
    const { isDark } = useTheme();

    const impact = (a * 0.4 + b * 0.2 + c * 0.15 + d * 0.25).toFixed(1);

    return (
        <div className="p-0">
            <h3 className={`mb-6 text-lg font-semibold ${isDark ? 'bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent' : 'text-amber-900'}`}>
                What-If Simulator
            </h3>

            <style>
                {`
                    input[type="range"] {
                        -webkit-appearance: none;
                        appearance: none;
                        background: transparent;
                        cursor: pointer;
                    }
                    
                    input[type="range"]::-webkit-slider-track {
                        background: linear-gradient(to right, ${isDark ? '#1e3a8a, #6366f1' : '#d97706, #f59e0b'});
                        height: 6px;
                        border-radius: 3px;
                    }
                    
                    input[type="range"]::-moz-range-track {
                        background: linear-gradient(to right, ${isDark ? '#1e3a8a, #6366f1' : '#d97706, #f59e0b'});
                        height: 6px;
                        border-radius: 3px;
                    }
                    
                    input[type="range"]::-webkit-slider-thumb {
                        -webkit-appearance: none;
                        appearance: none;
                        width: 18px;
                        height: 18px;
                        border-radius: 50%;
                        background: ${isDark ? '#a78bfa' : '#f59e0b'};
                        border: 2px solid ${isDark ? '#ddd6fe' : '#fbbf24'};
                        box-shadow: 0 0 10px ${isDark ? 'rgba(167, 139, 250, 0.5)' : 'rgba(245, 158, 11, 0.5)'};
                        cursor: pointer;
                    }
                    
                    input[type="range"]::-moz-range-thumb {
                        width: 18px;
                        height: 18px;
                        border-radius: 50%;
                        background: ${isDark ? '#a78bfa' : '#f59e0b'};
                        border: 2px solid ${isDark ? '#ddd6fe' : '#fbbf24'};
                        box-shadow: 0 0 10px ${isDark ? 'rgba(167, 139, 250, 0.5)' : 'rgba(245, 158, 11, 0.5)'};
                        cursor: pointer;
                    }
                    
                    input[type="range"]:hover::-webkit-slider-thumb {
                        background: ${isDark ? '#c4b5fd' : '#fbbf24'};
                        box-shadow: 0 0 15px ${isDark ? 'rgba(167, 139, 250, 0.8)' : 'rgba(245, 158, 11, 0.8)'};
                    }
                    
                    input[type="range"]:hover::-moz-range-thumb {
                        background: ${isDark ? '#c4b5fd' : '#fbbf24'};
                        box-shadow: 0 0 15px ${isDark ? 'rgba(167, 139, 250, 0.8)' : 'rgba(245, 158, 11, 0.8)'};
                    }
                `}
            </style>

            {[['Influencer', a, sa], ['Ads', b, sb], ['Refresh', c, sc], ['Engagement', d, sd]].map(
                ([l, v, s]) => (
                    <div key={l} className="mb-5">
                        <div className="flex justify-between items-center mb-2">
                            <label className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-amber-800'}`}>{l}</label>
                            <span className={`text-sm font-semibold ${isDark ? 'text-purple-400' : 'text-amber-600'}`}>{v}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={v}
                            onChange={e => s(+e.target.value)}
                            className="w-full"
                        />
                    </div>
                )
            )}

            <div className={`text-center mt-8 p-6 rounded-xl border ${isDark ? 'bg-gradient-to-br from-blue-950/50 to-purple-950/50 border-purple-500/20' : 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-300'}`}>
                <p className={`text-sm mb-2 uppercase tracking-wide ${isDark ? 'text-gray-400' : 'text-amber-700'}`}>Predicted Impact</p>
                <p className={`text-5xl font-bold ${isDark ? 'bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent' : 'text-amber-900'}`}>
                    {impact}%
                </p>
            </div>
        </div>
    );
};

export default WhatIfSimulator;
