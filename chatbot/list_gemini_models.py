from google import genai
import os
from dotenv import load_dotenv, find_dotenv

load_dotenv(find_dotenv('chatbot/.env'))

KEY = os.getenv("GEMINI_API_KEY")
print(f"Checking models for key: {KEY[:10]}...")

try:
    client = genai.Client(api_key=KEY)
    # The new SDK might use a different method to list models, 
    # but let's try the standard one or just print error if it fails
    # actually, for google-genai (v1), it is client.models.list()
    
    print("Available Models (1.5 variants):")
    for m in client.models.list():
        if "1.5" in m.name:
            print(f" - {m.name}")

except Exception as e:
    print(f"Error: {e}")
