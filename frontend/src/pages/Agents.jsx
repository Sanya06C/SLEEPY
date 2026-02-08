import React, { useState, useEffect } from 'react';
import { getAvailableBrands, analyzeBrand } from '../services/api';

const Agents = () => {
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedBrand, setSelectedBrand] = useState(null);
    const [analysisResult, setAnalysisResult] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);

    useEffect(() => {
        fetchBrands();
    }, []);

    const fetchBrands = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getAvailableBrands();
            setBrands(data.brands || []);
        } catch (err) {
            setError('Failed to load brands: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAnalyze = async (brandId) => {
        try {
            setAnalyzing(true);
            setSelectedBrand(brandId);
            setError(null);
            const result = await analyzeBrand(brandId);
            setAnalysisResult(result);
        } catch (err) {
            setError('Failed to analyze brand: ' + err.message);
            setAnalysisResult(null);
        } finally {
            setAnalyzing(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading agents...</div>
            </div>
        );
    }

    if (error && !brands.length) {
        return (
            <div className="p-6 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-red-600">{error}</p>
                <button
                    onClick={fetchBrands}
                    className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Brand Intelligence Agents</h2>
                <p className="text-gray-600">Select a brand to run trend decline analysis on real CSV data</p>
            </div>

            {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {brands.map((brand) => (
                    <div
                        key={brand.id}
                        className={`bg-white p-6 rounded-2xl shadow-sm border transition-all duration-200 cursor-pointer hover:shadow-md ${selectedBrand === brand.id ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-100'
                            }`}
                        onClick={() => handleAnalyze(brand.id)}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl">
                                {brand.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">{brand.name}</h3>
                                <p className="text-sm text-gray-500">Brand Agent</p>
                            </div>
                        </div>
                        <button
                            disabled={analyzing && selectedBrand === brand.id}
                            className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                        >
                            {analyzing && selectedBrand === brand.id ? 'Analyzing...' : 'Run Analysis'}
                        </button>
                    </div>
                ))}
            </div>

            {analysisResult && (
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">{analysisResult.brand_name}</h3>
                                <p className="text-gray-600">{analysisResult.campaign_name}</p>
                            </div>
                            <div className={`px-4 py-2 rounded-full text-sm font-semibold ${analysisResult.lifecycle_stage === 'Growth' ? 'bg-green-100 text-green-700' :
                                analysisResult.lifecycle_stage === 'Peak' ? 'bg-blue-100 text-blue-700' :
                                    analysisResult.lifecycle_stage === 'Decline' ? 'bg-orange-100 text-orange-700' :
                                        'bg-red-100 text-red-700'
                                }`}>
                                {analysisResult.lifecycle_stage}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-gradient-to-br from-red-50 to-orange-50 p-4 rounded-xl">
                                <div className="text-xs font-medium text-gray-600 mb-1">Decline Probability</div>
                                <div className="text-2xl font-bold text-red-600">{(analysisResult.decline_probability * 100).toFixed(1)}%</div>
                            </div>

                            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl">
                                <div className="text-xs font-medium text-gray-600 mb-1">Health Score</div>
                                <div className="text-2xl font-bold text-green-600">{analysisResult.health_score.toFixed(1)}%</div>
                            </div>

                            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-xl">
                                <div className="text-xs font-medium text-gray-600 mb-1">Lifecycle Stage</div>
                                <div className="text-2xl font-bold text-purple-600">{analysisResult.lifecycle_stage}</div>
                            </div>

                            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl">
                                <div className="text-xs font-medium text-gray-600 mb-1">Collapse ETA</div>
                                <div className="text-lg font-bold text-blue-600">{analysisResult.collapse_eta_days}</div>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-xl mb-6">
                            <h4 className="font-semibold text-gray-900 mb-2">Explainable Insights</h4>
                            <p className="text-gray-700 leading-relaxed">{analysisResult.explainable_insights}</p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-white border border-gray-200 p-4 rounded-xl">
                                <div className="text-xs font-medium text-gray-500 mb-1">Engagement</div>
                                <div className={`text-sm font-semibold ${analysisResult.decline_drivers?.engagement === 'High Decay' ? 'text-red-600' : 'text-green-600'
                                    }`}>
                                    {analysisResult.decline_drivers?.engagement || 'N/A'}
                                </div>
                            </div>

                            <div className="bg-white border border-gray-200 p-4 rounded-xl">
                                <div className="text-xs font-medium text-gray-500 mb-1">Sentiment</div>
                                <div className={`text-sm font-semibold ${analysisResult.decline_drivers?.sentiment === 'Negative Shift' ? 'text-red-600' : 'text-green-600'
                                    }`}>
                                    {analysisResult.decline_drivers?.sentiment || 'N/A'}
                                </div>
                            </div>

                            <div className="bg-white border border-gray-200 p-4 rounded-xl">
                                <div className="text-xs font-medium text-gray-500 mb-1">Influencer</div>
                                <div className={`text-sm font-semibold ${analysisResult.decline_drivers?.influencer === 'Disengaging' ? 'text-red-600' : 'text-green-600'
                                    }`}>
                                    {analysisResult.decline_drivers?.influencer || 'N/A'}
                                </div>
                            </div>

                            <div className="bg-white border border-gray-200 p-4 rounded-xl">
                                <div className="text-xs font-medium text-gray-500 mb-1">Saturation</div>
                                <div className={`text-sm font-semibold ${analysisResult.decline_drivers?.saturation === 'Saturated' ? 'text-red-600' : 'text-green-600'
                                    }`}>
                                    {analysisResult.decline_drivers?.saturation || 'N/A'}
                                </div>
                            </div>
                        </div>

                        {analysisResult.graph_data && (
                            <div className="space-y-4">
                                <h4 className="font-semibold text-gray-900">Trend Data</h4>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="bg-blue-50 p-4 rounded-xl">
                                        <div className="text-xs font-medium text-gray-600 mb-2">Engagement Trend</div>
                                        <div className="flex items-end gap-1 h-16">
                                            {analysisResult.graph_data?.engagement_trend ? analysisResult.graph_data.engagement_trend.map((val, idx) => (
                                                <div
                                                    key={idx}
                                                    className="flex-1 bg-blue-500 rounded-t"
                                                    style={{ height: `${val * 100}%` }}
                                                ></div>
                                            )) : <div className="text-xs text-gray-400">No data</div>}
                                        </div>
                                    </div>

                                    <div className="bg-purple-50 p-4 rounded-xl">
                                        <div className="text-xs font-medium text-gray-600 mb-2">Sentiment Trend</div>
                                        <div className="flex items-end gap-1 h-16">
                                            {analysisResult.graph_data?.sentiment_trend ? analysisResult.graph_data.sentiment_trend.map((val, idx) => (
                                                <div
                                                    key={idx}
                                                    className="flex-1 bg-purple-500 rounded-t"
                                                    style={{ height: `${Math.abs(val) * 50 + 50}%` }}
                                                ></div>
                                            )) : <div className="text-xs text-gray-400">No data</div>}
                                        </div>
                                    </div>

                                    <div className="bg-green-50 p-4 rounded-xl">
                                        <div className="text-xs font-medium text-gray-600 mb-2">Influencer Trend</div>
                                        <div className="flex items-end gap-1 h-16">
                                            {analysisResult.graph_data?.influencer_trend ? analysisResult.graph_data.influencer_trend.map((val, idx) => (
                                                <div
                                                    key={idx}
                                                    className="flex-1 bg-green-500 rounded-t"
                                                    style={{ height: `${val * 100}%` }}
                                                ></div>
                                            )) : <div className="text-xs text-gray-400">No data</div>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Agents;
