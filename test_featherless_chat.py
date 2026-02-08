import requests
import json

url = "http://localhost:8000/chat"
headers = {"Content-Type": "application/json"}

payload = {
    "session_id": "test-featherless",
    "message": "Hello! Can you analyze brand decline factors?"
}

try:
    print("Testing Featherless/DeepSeek integration...")
    response = requests.post(url, json=payload, headers=headers, timeout=30)
    print(f"Status Code: {response.status_code}")
    
    if response.status_code == 200:
        data = response.json()
        reply = data.get("reply", "")
        print(f"\nReply (first 200 chars):\n{reply[:200]}")
        
        if "Influencer Disconnect" in reply or len(reply) > 50:
            print("\nSUCCESS: Got a valid response from Featherless!")
        else:
            print(f"\nFull Reply:\n{reply}")
    else:
        print(f"Error Response: {response.text}")
        
except Exception as e:
    print(f"Error: {e}")
