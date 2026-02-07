import React, { useState, useEffect } from 'react';
import { getAvailableBrands, analyzeBrand, runForecast } from '../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import DeclineRadarMeter from '../DeclineRadarMeter';
import SaturationLayer from '../SaturationLayer';
import TrendLifecycleChart from '../TrendLifecycleChart';

const Analytics = () => {
    const [brands, setBrands] = useState([]);
    const [selectedBrand, setSelectedBrand] = useState(null);
    const [analyticsData, setAnalyticsData] = useState(null);
    const [forecastData, setForecastData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [forecasting, setForecasting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchBrands();
    }, []);

    const fetchBrands = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getAvailableBrands();
            setBrands(data.brands || []);
            if (data.brands && data.brands.length > 0) {
                await loadAnalytics(data.brands[0].id);
            }
        } catch (err) {
            setError('Failed to load analytics: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const loadAnalytics = async (brandId) => {
        try {
            setLoading(true);
            setError(null);
            setSelectedBrand(brandId);
            const result = await analyzeBrand(brandId);
            setAnalyticsData(result);
        } catch (err) {
            setError('Failed to load analytics data: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRunForecast = async () => {
        try {
            setForecasting(true);
            setError(null);
            const result = await runForecast(selectedBrand, 5);
            setForecastData(result.data);
        } catch (err) {
            setError('Failed to run forecast: ' + err.message);
        } finally {
            setForecasting(false);
        }
    };

    if (loading && !analyticsData) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg text-gray-600">Loading analytics...</div>
            </div>
        );
    }

    const prepareForecastChartData = () => {
        if (!forecastData) return [];

        const historical = forecastData.historical.time.map((t, i) => ({
            time: t,
            actual: forecastData.historical.values[i],
            type: 'historical'
        }));

        const forecast = forecastData.forecast.time.map((t, i) => ({
            time: t,
            forecast: forecastData.forecast.values[i],
            lower: forecastData.forecast.lower_bound[i],
            upper: forecastData.forecast.upper_bound[i],
            type: 'forecast'
        }));

        return [...historical, ...forecast];
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Analytics Dashboard</h2>
                    <p className="text-gray-600">Real-time trend analysis and forecasting</p>
                </div>

                <div className="flex gap-4">
                    <select
                        value={selectedBrand || ''}
                        onChange={(e) => loadAnalytics(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        {brands.map((brand) => (
                            <option key={brand.id} value={brand.id}>
                                {brand.name}
                            </option>
                        ))}
                    </select>

                    <button
                        onClick={handleRunForecast}
                        disabled={forecasting || !selectedBrand}
                        className="px-6 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                    >
                        {forecasting ? 'Running Forecast...' : 'Run Forecast'}
                    </button>
                </div>
            </div>

            {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
                    {error}
                </div>
            )}

            {forecastData && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Views Forecast - {forecastData.brand}</h3>
                            <p className="text-sm text-gray-600">Historical data + 5-period ahead forecast</p>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-gray-500">Trend Direction</div>
                            <div className={`text-lg font-bold ${forecastData.metrics.trend_direction === 'upward' ? 'text-green-600' : 'text-red-600'}`}>
                                {forecastData.metrics.trend_direction === 'upward' ? '↗ Upward' : '↘ Downward'}
                            </div>
                        </div>
                    </div>

                    <ResponsiveContainer width="100%" height={400}>
                        <AreaChart data={prepareForecastChartData()}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis
                                dataKey="time"
                                stroke="#6b7280"
                                style={{ fontSize: '12px' }}
                            />
                            <YAxis
                                stroke="#6b7280"
                                style={{ fontSize: '12px' }}
                                tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#fff',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px'
                                }}
                                formatter={(value) => [(value / 1000000).toFixed(2) + 'M', '']}
                            />
                            <Legend />
                            <Area
                                type="monotone"
                                dataKey="upper"
                                stroke="#c7d2fe"
                                fill="#e0e7ff"
                                fillOpacity={0.3}
                                name="Upper Bound"
                            />
                            <Area
                                type="monotone"
                                dataKey="lower"
                                stroke="#c7d2fe"
                                fill="#e0e7ff"
                                fillOpacity={0.3}
                                name="Lower Bound"
                            />
                            <Line
                                type="monotone"
                                dataKey="actual"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                dot={{ fill: '#3b82f6', r: 4 }}
                                name="Actual Views"
                            />
                            <Line
                                type="monotone"
                                dataKey="forecast"
                                stroke="#8b5cf6"
                                strokeWidth={2}
                                strokeDasharray="5 5"
                                dot={{ fill: '#8b5cf6', r: 4 }}
                                name="Forecast"
                            />
                        </AreaChart>
                    </ResponsiveContainer>

                    <div className="grid grid-cols-3 gap-4 mt-6">
                        <div className="bg-blue-50 p-4 rounded-xl">
                            <div className="text-xs font-medium text-gray-600 mb-1">Last Actual</div>
                            <div className="text-xl font-bold text-blue-600">
                                {(forecastData.metrics.last_actual_value / 1000000).toFixed(2)}M
                            </div>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-xl">
                            <div className="text-xs font-medium text-gray-600 mb-1">Next Forecast</div>
                            <div className="text-xl font-bold text-purple-600">
                                {(forecastData.metrics.forecast_start_value / 1000000).toFixed(2)}M
                            </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl">
                            <div className="text-xs font-medium text-gray-600 mb-1">Std Error</div>
                            <div className="text-xl font-bold text-gray-700">
                                {(forecastData.metrics.std_error / 1000000).toFixed(2)}M
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {analyticsData && (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-gray-500 font-medium text-xs uppercase tracking-wider mb-2">Decline Risk</h3>
                            <div className="text-3xl font-bold text-gray-900">{analyticsData.decline_score?.toFixed(1) || 'N/A'}%</div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-gray-500 font-medium text-xs uppercase tracking-wider mb-2">Status</h3>
                            <div className="text-3xl font-bold text-gray-900">{analyticsData.lifecycle_stage || 'N/A'}</div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-gray-500 font-medium text-xs uppercase tracking-wider mb-2">Overall Health</h3>
                            <div className="text-3xl font-bold text-gray-900">
                                {analyticsData.decline_score ? (100 - analyticsData.decline_score).toFixed(1) : 'N/A'}%
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <TrendLifecycleChart />
                        <DeclineRadarMeter />
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <SaturationLayer />
                    </div>

                    {analyticsData.executive_summary && (
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Executive Summary</h3>
                            <p className="text-gray-600 leading-relaxed">{analyticsData.executive_summary}</p>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Analytics;
