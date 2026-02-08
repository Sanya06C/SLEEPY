import pandas as pd
from typing import Dict, List

class DataAnalyzer:
    def __init__(self, csv_path: str = "trend_decline_master.csv"):
        self.df = pd.read_csv(csv_path)
        
    def analyze_brand(self, brand_name: str) -> Dict:
        """Calculate real metrics for a specific brand"""
        brand_data = self.df[self.df['Brand'] == brand_name]
        
        if brand_data.empty:
            return {"error": f"No data found for {brand_name}"}
        
        # Calculate metrics
        total_reels = len(brand_data)
        avg_views = int(brand_data['Views'].mean())
        max_views = int(brand_data['Views'].max())
        min_views = int(brand_data['Views'].min())
        
        # Engagement distribution
        engagement_counts = brand_data['Engagement_Level'].value_counts()
        high_pct = (engagement_counts.get('Very High', 0) / total_reels) * 100
        medium_pct = (engagement_counts.get('High', 0) / total_reels) * 100
        low_pct = (engagement_counts.get('Medium', 0) + engagement_counts.get('Low', 0)) / total_reels * 100
        
        # Influencer impact
        with_influencer = brand_data[brand_data['Influencer_Collab'] == 'Yes']
        without_influencer = brand_data[brand_data['Influencer_Collab'] == 'No']
        
        influencer_count = len(with_influencer)
        if len(with_influencer) > 0 and len(without_influencer) > 0:
            avg_views_with = with_influencer['Views'].mean()
            avg_views_without = without_influencer['Views'].mean()
            influencer_boost = ((avg_views_with - avg_views_without) / avg_views_without) * 100
        else:
            influencer_boost = 0
        
        # Engagement trend (first vs last)
        if total_reels >= 2:
            first_engagement = brand_data.iloc[0]['Engagement_Level']
            last_engagement = brand_data.iloc[-1]['Engagement_Level']
            engagement_levels = {'Very High': 5, 'High': 4, 'Medium': 3, 'Low': 2}
            first_score = engagement_levels.get(first_engagement, 3)
            last_score = engagement_levels.get(last_engagement, 3)
            engagement_drop_pct = ((first_score - last_score) / first_score) * 100 if first_score > 0 else 0
        else:
            engagement_drop_pct = 0
        
        # Sentiment analysis
        positive_tones = brand_data['Comment_Tone'].str.contains('positive|Positive|admiration|playful|Humorous', case=False, na=False).sum()
        sentiment_positive_pct = (positive_tones / total_reels) * 100
        
        # Top performing reel
        top_reel = brand_data.loc[brand_data['Views'].idxmax()]
        
        # Trend Ranking Logic
        engagement_map = {'Very High': 5, 'High': 4, 'Medium': 3, 'Low': 2}
        trends_list = []
        
        for _, row in brand_data.iterrows():
            theme = row['Reel_Theme_Trend']
            eng_score = engagement_map.get(row['Engagement_Level'], 1)
            views = int(row['Views'])
            # Composite score: Engagement (weight 70%) + View Percentile (weight 30%)
            # Simple view score relative to max
            view_score = (views / max_views) * 5 if max_views > 0 else 0
            total_score = (eng_score * 0.7) + (view_score * 0.3)
            
            trends_list.append({
                "theme": theme,
                "score": total_score,
                "engagement": row['Engagement_Level'],
                "views": views
            })
            
        # Sort by score ascending (Lowest score = Most Declining/At Risk)
        sorted_trends = sorted(trends_list, key=lambda x: x['score'])
        
        return {
            "total_reels": total_reels,
            "avg_views": avg_views,
            "max_views": max_views,
            "min_views": min_views,
            "view_variance_pct": ((max_views - min_views) / avg_views) * 100,
            "high_engagement_pct": round(high_pct, 1),
            "medium_engagement_pct": round(medium_pct, 1),
            "low_engagement_pct": round(low_pct, 1),
            "influencer_collab_count": influencer_count,
            "influencer_boost_pct": round(influencer_boost, 1),
            "engagement_drop_pct": round(engagement_drop_pct, 1),
            "sentiment_positive_pct": round(sentiment_positive_pct, 1),
            "top_reel_theme": top_reel['Reel_Theme_Trend'],
            "top_reel_views": int(top_reel['Views']),
            "ranked_trends": sorted_trends
        }

# Singleton instance
data_analyzer = DataAnalyzer()
