import requests
import json

BASE_URL = "http://localhost:8000"

print("Testing Featherless Chatbot Integration")
print("=" * 60)

# Test 1: Chat without context
print("\n1. Testing basic chat (no context)...")
try:
    response = requests.post(
        f"{BASE_URL}/chat",
        json={
            "message": "What factors cause social media campaigns to decline?"
        }
    )
    if response.status_code == 200:
        result = response.json()
        print(f"   ✅ Featherless API responded:")
        print(f"   {result['response']}")
        print(f"   Powered by: {result['powered_by']}")
    else:
        print(f"   ❌ Error: {response.status_code} - {response.text}")
except Exception as e:
    print(f"   ❌ Failed: {e}")

# Test 2: Chat with campaign context
print("\n2. Testing context-aware chat...")
try:
    # Get a brand analysis first
    brand_response = requests.post(f"{BASE_URL}/analyze-brand/netflix_india")
    if brand_response.status_code == 200:
        brand_data = brand_response.json()
        
        # Now ask about the specifi campaign
        chat_response = requests.post(
            f"{BASE_URL}/chat",
            json={
                "message": "Why is this campaign declining?",
                "context": brand_data
            }
        )
        
        if chat_response.status_code == 200:
            result = chat_response.json()
            print(f"   ✅ Context-aware response:")
            print(f"   {result['response'][:200]}...")
        else:
            print(f"   ❌ Chat error: {chat_response.text}")
    else:
        print(f"   ❌ Brand analysis failed: {brand_response.text}")
except Exception as e:
    print(f"   ❌ Failed: {e}")

print("\n" + "=" * 60)
print("Chatbot integration test complete!")
print("Frontend: http://localhost:8501")
print("API Docs: http://localhost:8000/docs")
