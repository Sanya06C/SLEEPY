from google import genai
from chatbot.core.config import Config
from chatbot.core.prompt import build_prompt
from typing import List, Dict

class GeminiClient:
    def __init__(self):
        # New SDK Initialization
        self.client = genai.Client(api_key=Config.GEMINI_API_KEY)
        self.model_name = Config.MODEL_NAME

    def generate_reply(self, user_input: str, history: List[Dict[str, str]] = None) -> str:
        if history is None:
            history = []
            
        try:
            # Deterministic prompt construction (text-based)
            prompt = build_prompt(user_input, history)
            
            # New SDK usage
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=prompt
            )
            
            return response.text
        except Exception as e:
            return f"Error: {str(e)}"

# Singleton instance
llm_client = GeminiClient()
