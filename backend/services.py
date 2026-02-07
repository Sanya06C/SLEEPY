import pandas as pd
from typing import List, Dict, Any
from backend.trend_decline_agent import analyze_brand_trend
from backend.models import UnifiedResponseSchema

# ----------------------------------------------------
# 1. CSV-Based Data Service
# ----------------------------------------------------
class MockDataService:
    """
    Loads curated campaign data from CSV file.
    Transforms CSV columns to match agent requirements.
    """
    def __init__(self, csv_path='trend_decline_master.csv'):
        self.csv_path = csv_path
        self.raw_df = pd.read_csv(csv_path)
        self.brands = self._load_brands_from_csv()

    def _load_brands_from_csv(self):
        """Transform CSV data into brand-grouped structure."""
        brands_data = {}
        
        # Group by Brand
        for brand_name in self.raw_df['Brand'].unique():
            brand_df = self.raw_df[self.raw_df['Brand'] == brand_name].copy()
            
            # Create brand ID (lowercase, spaces to underscore)
            brand_id = brand_name.lower().replace(' ', '_')
            
            # Transform each row into time-series format
            transformed_data = []
            for row_idx, (_, row) in enumerate(brand_df.iterrows()):
                # Map CSV columns to expected schema
                engagement_level = row['Engagement_Level']
                
                # Map engagement level to numeric rate
                engagement_map = {
                    'Very High': 0.15,
                    'High': 0.10,
                    'Medium': 0.05,
                    'Low': 0.02
                }
                engagement_rate = engagement_map.get(engagement_level, 0.05)
                
                # Calculate engagement growth (use views as proxy for trend)
                views = row['Views']
                if row_idx > 0:
                    prev_views = brand_df.iloc[row_idx-1]['Views']
                    growth = (views - prev_views) / max(prev_views, 1)
                    engagement_growth = max(min(growth, 0.1), -0.1)  # Cap at +/- 10%
                else:
                    engagement_growth = 0.0
                
                # Map comment tone to sentiment score (-1 to 1)
                tone = str(row['Comment_Tone']).lower()
                if 'positive' in tone or 'admiration' in tone or 'celebratory' in tone:
                    sentiment_score = 0.7
                elif 'humor' in tone or 'playful' in tone:
                    sentiment_score = 0.5
                elif 'relatable' in tone:
                    sentiment_score = 0.3
                elif 'confused' in tone or 'low excitement' in tone:
                    sentiment_score = -0.3
                elif 'fatigue' in tone or 'repetition' in tone:
                    sentiment_score = -0.5
                else:
                    sentiment_score = 0.0
                
                # Map influencer collaboration to participation ratio
                influencer_collab = row['Influencer_Collab']
                influencer_ratio = 0.5 if influencer_collab == 'Yes' else 0.2
                
                # Use views as content volume proxy
                content_volume = int(views / 1000)  # Scale down for readability
                
                # Create date (use row index as days)
                date = f"2026-01-{row_idx+1:02d}"
                
                transformed_data.append({
                    'date': date,
                    'engagement_rate': engagement_rate,
                    'engagement_growth_or_drop': engagement_growth,
                    'sentiment_score': sentiment_score,
                    'influencer_participation_ratio': influencer_ratio,
                    'content_volume': content_volume,
                    'hashtag_density': 0.15  # Default placeholder
                })
            
            # Extract campaign name from first reel's context/theme
            campaign_name = brand_df.iloc[0]['Context'] if 'Context' in brand_df.columns else "Campaign"
            
            brands_data[brand_id] = {
                'brand_name': brand_name,
                'campaign_name': campaign_name,
                'data': transformed_data
            }
        
        return brands_data

    def get_brands(self):
        return [{"id": k, "name": v["brand_name"]} for k, v in self.brands.items()]

    def get_brand_data(self, brand_id: str) -> Dict[str, Any]:
        return self.brands.get(brand_id)

mock_service = MockDataService()

# ----------------------------------------------------
# 2. Service Endpoints
# ----------------------------------------------------

def get_available_brands_service():
    """Returns list of curated brands."""
    return {"brands": mock_service.get_brands()}

def analyze_brand_service(brand_id: str) -> UnifiedResponseSchema:
    """
    Analyzes specific brand campaign trend.
    """
    brand_data = mock_service.get_brand_data(brand_id)
    if not brand_data:
        raise ValueError(f"Brand {brand_id} not found")
        
    df = pd.DataFrame(brand_data['data'])
    # Attach metadata to DF for agent convenience
    df['brand_name'] = brand_data['brand_name']
    df['campaign_name'] = brand_data['campaign_name']
    
    # Analyze
    result = analyze_brand_trend(df)
    
    return UnifiedResponseSchema(**result)

# Legacy stub for compatibility if needed (deprecated)
def analyze_trend_stub(data):
    pass
