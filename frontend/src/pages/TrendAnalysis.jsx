import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import apiClient from '../services/api';

export default function TrendAnalysis() {
    const { id } = useParams();
    const [explanation, setExplanation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Mock details based on ID for context
    const trendName = id === '3' ? 'Fast Fashion Hauls' : `Trend #${id}`;

    // Data context to send to Featherless
    const dataContext = `Trend: ${trendName}. Metric: Views=2.5M, Engagement=Low, Status=Declining.`;

    const handleRunAnalysis = async () => {
        setLoading(true);
        setError(null);
        try {
            // Call Featherless endpoint
            const response = await apiClient.post('/analysis/run', {
                query: `Analyze why ${trendName} is declining despite high views.`,
                data_context: dataContext
            });

            if (response.data.status === 'failed') {
                setError(response.data.explanation || "Analysis failed.");
            } else {
                setExplanation(response.data.explanation);
            }
        } catch (err) {
            console.error("Analysis failed", err);
            setError("Failed to run analysis. Ensure backend is running.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-100 mb-2">{trendName}</h1>
                <p className="text-gray-400">Deep Dive Analysis (Featherless AI)</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-[#020617] p-6 rounded-xl border border-gray-800">
                    <h3 className="text-sm text-gray-500 uppercase mb-1">Status</h3>
                    <p className="text-2xl font-bold text-red-400">Declining</p>
                </div>
                <div className="bg-[#020617] p-6 rounded-xl border border-gray-800">
                    <h3 className="text-sm text-gray-500 uppercase mb-1">Impact score</h3>
                    <p className="text-2xl font-bold text-yellow-400">High</p>
                </div>
                <div className="bg-[#020617] p-6 rounded-xl border border-gray-800">
                    <h3 className="text-sm text-gray-500 uppercase mb-1">Sentiment</h3>
                    <p className="text-2xl font-bold text-gray-100">Negative</p>
                </div>
            </div>

            <div className="bg-[#020617] rounded-xl border border-gray-800 p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-100">AI Reasoning</h2>
                    <button
                        onClick={handleRunAnalysis}
                        disabled={loading}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Analyzing...' : 'Run Analysis'}
                    </button>
                </div>

                {error && <div className="text-red-400 mb-4 p-3 bg-red-900/20 rounded-lg">{error}</div>}

                {explanation ? (
                    <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800">
                        <h3 className="text-sm font-medium text-indigo-400 mb-4 uppercase tracking-wider">Step-by-Step Explanation</h3>
                        <div className="prose prose-invert max-w-none">
                            <p className="whitespace-pre-wrap text-gray-300 leading-relaxed font-mono text-sm">{explanation}</p>
                        </div>
                    </div>
                ) : (
                    <div className="text-gray-500 text-center py-12 border-2 border-dashed border-gray-800 rounded-lg">
                        Click "Run Analysis" to generate insights via Featherless API
                    </div>
                )}
            </div>
        </div>
    );
}
