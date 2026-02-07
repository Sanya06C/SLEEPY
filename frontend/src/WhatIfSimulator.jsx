import React, { useState } from 'react';

const WhatIfSimulator = () => {
    const [a, sa] = useState(50);
    const [b, sb] = useState(50);
    const [c, sc] = useState(50);
    const [d, sd] = useState(50);

    const impact = (a * 0.4 + b * 0.2 + c * 0.15 + d * 0.25).toFixed(1);

    return (
        <div className="p-6 bg-white rounded-xl shadow-md">
            <h3 className="mb-6 text-lg font-semibold">What-If Simulator</h3>

            {[['Influencer', a, sa], ['Ads', b, sb], ['Refresh', c, sc], ['Engagement', d, sd]].map(
                ([l, v, s]) => (
                    <div key={l} className="mb-4">
                        <label className="text-sm">{l}</label>
                        <input type="range" min="0" max="100" value={v} onChange={e => s(+e.target.value)} className="w-full" />
                    </div>
                )
            )}

            <div className="text-center">
                <p className="text-sm">Predicted Impact</p>
                <p className="text-4xl font-bold text-indigo-600">{impact}%</p>
            </div>
        </div>
    );
};

export default WhatIfSimulator;
