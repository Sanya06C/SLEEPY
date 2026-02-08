import requests
import os
from dotenv import load_dotenv, find_dotenv

load_dotenv(find_dotenv('chatbot/.env'))

API_KEY = os.getenv("FEATHERLESS_API_KEY")
BASE_URL = os.getenv("FEATHERLESS_BASE_URL", "https://api.featherless.ai/v1")

# List of potential models to test based on user preference
MODELS_TO_TEST = [
    "meta-llama/Meta-Llama-3-8B-Instruct",
    "meta-llama/Meta-Llama-3-70B-Instruct",
    "deepseek-ai/deepseek-llm-67b-chat",
    "Qwen/Qwen1.5-72B-Chat",
    "mistralai/Mistral-7B-Instruct-v0.1"
]

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}

print(f"Testing models with API Key: {API_KEY[:5]}...")

for model in MODELS_TO_TEST:
    print(f"\nTesting: {model}")
    payload = {
        "model": model,
        "prompt": "Hi",
        "max_tokens": 5
    }
    
    try:
        response = requests.post(f"{BASE_URL}/completions", headers=headers, json=payload, timeout=10)
        if response.status_code == 200:
            print(f"SUCCESS! {model} is working.")
            print(f"Response: {response.json()}")
            break # Stop at first working model
        else:
            print(f"Failed ({response.status_code}): {response.text}")
    except Exception as e:
        print(f"Error: {e}")
