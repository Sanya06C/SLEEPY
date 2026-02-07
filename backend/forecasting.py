import pandas as pd
import numpy as np
from typing import Dict, List, Any, Optional
from datetime import datetime, timedelta
import json

class TimeSeriesForecaster:
    """
    Time-series forecasting using simple statistical methods.
    Uses exponential smoothing for trend forecasting.
    """
    
    def __init__(self, csv_path='trend_decline_master.csv'):
        self.csv_path = csv_path
        self.forecast_cache = None
        
    def load_and_prepare_data(self, brand_id: Optional[str] = None) -> pd.DataFrame:
        """Load CSV and prepare time-series data."""
        df = pd.read_csv(self.csv_path)
        
        if brand_id:
            brand_map = {
                'netflix_india': 'Netflix India',
                'blinkit': 'Blinkit',
                'duolingo_india': 'Duolingo India',
                'spotify_india': 'Spotify India'
            }
            brand_name = brand_map.get(brand_id, brand_id)
            df = df[df['Brand'] == brand_name].copy()
        
        df = df.reset_index(drop=True)
        df['time_index'] = range(len(df))
        
        return df
    
    def forecast_views(self, brand_id: Optional[str] = None, periods: int = 5) -> Dict[str, Any]:
        """
        Forecast future views using exponential smoothing.
        """
        df = self.load_and_prepare_data(brand_id)
        
        if len(df) == 0:
            raise ValueError("No data available for forecasting")
        
        views = df['Views'].values
        time_indices = df['time_index'].values
        
        np.random.seed(42)
        
        alpha = 0.3
        level = views[0]
        trend = 0
        forecast_values = []
        historical_fitted = []
        
        for i in range(len(views)):
            historical_fitted.append(level + trend)
            if i < len(views):
                level_prev = level
                level = alpha * views[i] + (1 - alpha) * (level + trend)
                trend = 0.1 * (level - level_prev) + 0.9 * trend
        
        for i in range(periods):
            forecast_val = level + (i + 1) * trend
            forecast_values.append(max(0, forecast_val))
        
        std_error = np.std(views - np.array(historical_fitted[:len(views)]))
        
        lower_bound = [max(0, fv - 1.96 * std_error * np.sqrt(i + 1)) for i, fv in enumerate(forecast_values)]
        upper_bound = [fv + 1.96 * std_error * np.sqrt(i + 1) for i, fv in enumerate(forecast_values)]
        
        future_indices = list(range(len(views), len(views) + periods))
        
        brand_name = df['Brand'].iloc[0] if len(df) > 0 else 'All Brands'
        
        result = {
            'brand': brand_name,
            'historical': {
                'time': time_indices.tolist(),
                'values': views.tolist(),
                'fitted': historical_fitted
            },
            'forecast': {
                'time': future_indices,
                'values': [float(v) for v in forecast_values],
                'lower_bound': [float(v) for v in lower_bound],
                'upper_bound': [float(v) for v in upper_bound]
            },
            'metrics': {
                'last_actual_value': float(views[-1]),
                'forecast_start_value': float(forecast_values[0]),
                'trend_direction': 'upward' if trend > 0 else 'downward',
                'std_error': float(std_error)
            }
        }
        
        self.forecast_cache = result
        return result
    
    def get_cached_forecast(self) -> Optional[Dict[str, Any]]:
        """Return cached forecast results."""
        return self.forecast_cache

forecaster = TimeSeriesForecaster()

def run_forecast(brand_id: Optional[str] = None, periods: int = 5) -> Dict[str, Any]:
    """Run forecasting on CSV data."""
    return forecaster.forecast_views(brand_id, periods)

def get_forecast_results() -> Optional[Dict[str, Any]]:
    """Get latest forecast results."""
    return forecaster.get_cached_forecast()
