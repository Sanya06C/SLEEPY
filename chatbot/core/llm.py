from openai import OpenAI
from typing import List, Dict
import os
from dotenv import load_dotenv, find_dotenv

load_dotenv(find_dotenv('chatbot/.env'))

class FeatherlessClient:
    def __init__(self):
        self.client = OpenAI(
            base_url="https://api.featherless.ai/v1",
            api_key=os.getenv("FEATHERLESS_API_KEY"),
        )
        self.model_name = "meta-llama/Meta-Llama-3.1-70B-Instruct"

    def generate_reply(self, user_input: str, history: List[Dict[str, str]] = None) -> str:
        if history is None:
            history = []
            
        # Build messages in OpenAI format
        messages = [{"role": "system", "content": "You are an expert marketing analyst specializing in brand decline analysis and campaign optimization."}]
        
        # Add history messages
        for msg in history:
            role = msg.get("role", "user")
            content = msg.get("content", "")
            messages.append({"role": role, "content": content})
        
        # Add current user message
        messages.append({"role": "user", "content": user_input})
        
        # Call Featherless API with timeout
        response = self.client.chat.completions.create(
            model=self.model_name,
            messages=messages,
            timeout=20
        )
        
        return response.choices[0].message.content

# Singleton instance
llm_client = FeatherlessClient()
