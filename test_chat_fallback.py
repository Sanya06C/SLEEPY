import requests
import json

url = "http://localhost:8000/chat"
payload = {
    "session_id": "test-session",
    "message": "Why is the brand declining?"
}
headers = {
    "Content-Type": "application/json"
}

try:
    response = requests.post(url, json=payload, headers=headers)
    print(f"Status Code: {response.status_code}")
    print("Response Body:")
    print(json.dumps(response.json(), indent=2))
    
    if "Backup System Active" in response.text:
        print("\nSUCCESS: Fallback message detected.")
    else:
        print("\nFAILURE: Fallback message NOT detected.")
        
except Exception as e:
    print(f"Error: {e}")
