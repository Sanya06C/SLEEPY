import csv
from pathlib import Path

# Path to the CSV file (adjusting relative path from chatbot/analysis/data_loader.py to root)
# Assumes trend_decline_master.csv is in root: c:\Users\DELL\constipation\trend_decline_master.csv
CSV_PATH = Path(__file__).resolve().parent.parent.parent / 'trend_decline_master.csv'

def get_campaign_data(brand_name: str):
    """
    Retrieves campaign data for the specific brand from CSV.
    Returns a formatted string context or structured list.
    """
    if not CSV_PATH.exists():
        return f"Error: Data file not found at {CSV_PATH}"
    
    campaigns = []
    try:
        with open(CSV_PATH, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                # Case-insensitive partial match for robustness
                if brand_name.lower() in row.get('Brand', '').lower():
                    campaigns.append(row)
    except Exception as e:
        return f"Error reading data: {str(e)}"

    if not campaigns:
        return None

    # Format data for LLM Context
    context_str = f"Campaign Data for {brand_name}:\n"
    for c in campaigns:
        context_str += f"- Reel: {c['Reel_Theme_Trend']} | Views: {c['Views']} | Engagement: {c['Engagement_Level']} | Sentiment: {c['Comment_Tone']} | Influencer: {c['Influencer_Collab']} | Notes: {c['Notes']}\n"
    
    return context_str

def get_unique_brands():
    """
    Returns a list of unique brand names found in the CSV.
    """
    if not CSV_PATH.exists():
        return []
    
    brands = set()
    try:
        with open(CSV_PATH, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                if row.get('Brand'):
                    brands.add(row['Brand'].strip())
    except Exception:
        return []
    
    return sorted(list(brands))

