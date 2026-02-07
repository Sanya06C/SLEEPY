import React from 'react';

const KPICard = ({ title, value, change, positive }) => {
    return (
        <div className="bg-[#020617] border border-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow">
            <h3 className="text-gray-400 font-medium text-sm mb-2">{title}</h3>
            <div className="flex items-center justify-between">
                <p className="text-3xl font-bold text-gray-100">{value}</p>
                {change && (
                    <span className={`text-sm font-semibold ${positive ? 'text-green-400' : 'text-red-400'}`}>
                        {change}
                    </span>
                )}
            </div>
        </div>
    );
};

export default KPICard;
