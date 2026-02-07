import React, { useState, useEffect } from 'react';
import { healthCheck } from '../services/api';

const Settings = () => {
    const [apiStatus, setApiStatus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [settings, setSettings] = useState({
        apiUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
        theme: 'light',
        notifications: true,
        autoRefresh: false,
    });
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        checkApiStatus();
        const savedSettings = localStorage.getItem('appSettings');
        if (savedSettings) {
            setSettings({ ...settings, ...JSON.parse(savedSettings) });
        }
    }, []);

    const checkApiStatus = async () => {
        try {
            setLoading(true);
            const status = await healthCheck();
            setApiStatus(status);
        } catch (err) {
            setApiStatus({ status: 'Error', error: err.message });
        } finally {
            setLoading(false);
        }
    };

    const handleSave = () => {
        localStorage.setItem('appSettings', JSON.stringify(settings));
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const handleChange = (key, value) => {
        setSettings({ ...settings, [key]: value });
        setSaved(false);
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Settings</h2>
                <p className="text-gray-600">Configure your application preferences</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">API Configuration</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">API Base URL</label>
                        <input
                            type="text"
                            value={settings.apiUrl}
                            onChange={(e) => handleChange('apiUrl', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                            <div className="font-medium text-gray-900">API Status</div>
                            <div className="text-sm text-gray-600">
                                {loading ? 'Checking...' : apiStatus?.status || 'Unknown'}
                            </div>
                        </div>
                        <button
                            onClick={checkApiStatus}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Check Status
                        </button>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Settings</h3>

                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border-b border-gray-100">
                        <div>
                            <div className="font-medium text-gray-900">Theme</div>
                            <div className="text-sm text-gray-600">Choose your interface theme</div>
                        </div>
                        <select
                            value={settings.theme}
                            onChange={(e) => handleChange('theme', e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                            <option value="auto">Auto</option>
                        </select>
                    </div>

                    <div className="flex items-center justify-between p-4 border-b border-gray-100">
                        <div>
                            <div className="font-medium text-gray-900">Notifications</div>
                            <div className="text-sm text-gray-600">Enable push notifications</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={settings.notifications}
                                onChange={(e) => handleChange('notifications', e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>

                    <div className="flex items-center justify-between p-4">
                        <div>
                            <div className="font-medium text-gray-900">Auto Refresh</div>
                            <div className="text-sm text-gray-600">Automatically refresh data</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={settings.autoRefresh}
                                onChange={(e) => handleChange('autoRefresh', e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-4">
                <button
                    onClick={handleSave}
                    className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
                >
                    Save Settings
                </button>
            </div>

            {saved && (
                <div className="fixed bottom-4 right-4 px-6 py-3 bg-green-500 text-white rounded-lg shadow-lg animate-fade-in">
                    Settings saved successfully!
                </div>
            )}
        </div>
    );
};

export default Settings;
