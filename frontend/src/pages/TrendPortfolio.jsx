import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MOCK_TRENDS = [
    { id: '1', name: 'Eco-Friendly Packaging', views: '1.2M', engagement: 'High', status: 'Growing' },
    { id: '2', name: 'Digital Detox Apps', views: '850K', engagement: 'Medium', status: 'Stable' },
    { id: '3', name: 'Fast Fashion Hauls', views: '2.5M', engagement: 'Low', status: 'Declining' },
    { id: '4', name: 'AI Art Tools', views: '3.1M', engagement: 'Very High', status: 'Exploding' },
    { id: '5', name: 'Plant-Based Snacks', views: '900K', engagement: 'Medium', status: 'Stable' },
];

export default function TrendPortfolio() {
    // In a real app, this would fetch from backend. For now, we mock the list 
    // but the analysis of items will be real via Featherless.
    const [trends, setTrends] = useState(MOCK_TRENDS);

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-100 mb-6">Trend Portfolio</h1>

            <div className="bg-[#020617] border border-gray-800 rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left text-gray-300">
                    <thead className="bg-gray-900/50 border-b border-gray-800 text-xs uppercase font-medium text-gray-400">
                        <tr>
                            <th className="px-6 py-4">Trend Name</th>
                            <th className="px-6 py-4">Total Views</th>
                            <th className="px-6 py-4">Engagement</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {trends.map((trend) => (
                            <tr key={trend.id} className="hover:bg-gray-900 transition-colors group">
                                <td className="px-6 py-4 font-medium text-gray-100">{trend.name}</td>
                                <td className="px-6 py-4">{trend.views}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs ${trend.engagement.includes('High') ? 'bg-green-500/20 text-green-400' :
                                            trend.engagement === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                                'bg-red-500/20 text-red-400'
                                        }`}>
                                        {trend.engagement}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm">{trend.status}</td>
                                <td className="px-6 py-4">
                                    <Link
                                        to={`/trend/${trend.id}`}
                                        className="text-indigo-400 hover:text-indigo-300 text-sm font-medium"
                                    >
                                        Analyze →
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
