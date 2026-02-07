import os
import requests
from typing import Dict, Any, Optional

class FeatherlessChatbot:
    """
    Chatbot powered by Featherless AI for answering campaign decline questions.
    """
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.getenv('FEATHERLESS_API_KEY')
        self.api_endpoint = "https://api.featherless.ai/v1/chat/completions"
        self.model = "mistralai/Mistral-7B-Instruct-v0.3"
        
    def chat(self, user_message: str, context: Optional[Dict[str, Any]] = None) -> str:
        """
        Send a message to Featherless AI and get a response.
        
        Args:
            user_message: The user's question
            context: Optional context from campaign analysis
        
        Returns:
            str: AI-generated response
        """
        # Build context-aware prompt
        system_prompt = "You are an expert marketing analytics assistant helping brands understand campaign decline. Provide concise, actionable insights."
        
        if context:
            context_str = f"""
Current Campaign Context:
- Brand: {context.get('brand_name', 'Unknown')}
- Campaign: {context.get('campaign_name', 'Unknown')}
- Decline Probability: {context.get('decline_probability', 0):.1%}
- Lifecycle Stage: {context.get('lifecycle_stage', 'Unknown')}
- Health Score: {context.get('health_score', 0):.1f}/100
- Analysis: {context.get('explainable_insights', '')}

Answer the user's question based on this context.
"""
            system_prompt += context_str
        
        try:
            response = requests.post(
                self.api_endpoint,
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json"
                },
                json={
                    "model": self.model,
                    "messages": [
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_message}
                    ],
                    "max_tokens": 300,
                    "temperature": 0.7
                },
                timeout=10
            )
            
            if response.status_code == 200:
                result = response.json()
                return result['choices'][0]['message']['content']
            else:
                return f"Featherless API Error: {response.status_code} - {response.text}"
                
        except Exception as e:
            return f"Chat error: {str(e)}. Please check your Featherless API key."

# Singleton instance
chatbot = FeatherlessChatbot()
