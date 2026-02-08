from google import genai
import os

KEY = "AIzaSyByK32AwphUtiGJu1-B1yBwPL98tGqYwgU"

print(f"Testing Gemini Key: {KEY[:5]}...{KEY[-5:]}")

try:
    client = genai.Client(api_key=KEY)
    response = client.models.generate_content(
        model="gemini-2.0-flash", 
        contents="Hello"
    )
    print("SUCCESS!")
    print(response.text)
except Exception as e:
    print(f"FAILED: {e}")
