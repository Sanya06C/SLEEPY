import requests
import json
from chatbot.core.featherless_config import FeatherlessConfig

class FeatherlessService:
    def __init__(self):
        self.api_key = FeatherlessConfig.API_KEY
        self.base_url = FeatherlessConfig.BASE_URL
        self.model = FeatherlessConfig.MODEL
        
    def generate_detailed_analysis(self, company_name: str, campaign_data: str) -> dict:
        """
        Generates structured analysis using Featherless API.
        """
        if not self.api_key:
            return {"error": "Featherless API Key missing."}

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }
        
        # Strict Prompt Template
        prompt = f"""You are an advanced analytics engine for brand campaign decline prediction.
        
INPUT DATA:
Company: {company_name}
Campaign Data:
{campaign_data}

ANALYSIS OBJECTIVE:
Analyze the campaign performance over the provided data points. Detect decline signals (engagement drop, sentiment shift, saturation).

OUTPUT FORMAT (STRICT MARKDOWN):
1. Campaign Overview
   - Brand name
   - Observation summary
2. Decline Detection
   - Onset day/reel
   - Confidence level (Low/Medium/High)
3. Key Drivers of Decline
   - Engagement dynamics
   - Sentiment behavior
   - Influencer activity
   - Content saturation
4. Explainable Reasoning
   - Step-by-step logic linking trends to decline.
5. Business Insight
   - What went wrong
   - Why continue/stop
   - Strategic recommendation

TONE: Business-focused, clear, no jargon. NO MENTION of AI models or Featherless.

Generate the analysis now:
"""
        
        payload = {
            "model": self.model,
            "prompt": prompt,
            "max_tokens": 1500,
            "temperature": 0.5
        }
        
        try:
            response = requests.post(f"{self.base_url}/completions", headers=headers, json=payload)
            response.raise_for_status()
            data = response.json()
            full_text = data['choices'][0]['text'].strip()
            
            return {
                "explanation": full_text,
                "status": "success"
            }
        except Exception as e:
            return {"explanation": f"Analysis Error: {str(e)}", "status": "failed"}

featherless_service = FeatherlessService()

