from fastapi.testclient import TestClient
from chatbot.main import app
import os

client = TestClient(app)

def test_chat_interaction():
    """
    Test a full chat interaction with session memory.
    """
    session_id = "test-session-genai-sdk"
    
    # Message 1
    payload1 = {
        "session_id": session_id,
        "message": "Hello, are you using the new SDK?"
    }
    
    print(f"Sending request to /chat with session_id={session_id}...")
    try:
        response1 = client.post("/chat", json=payload1)
        
        if response1.status_code != 200:
            print(f"❌ Error: {response1.status_code} - {response1.text}")
            exit(1)
            
        data1 = response1.json()
        print(f"Reply: {data1.get('reply', 'No reply field')}")
        
        assert "reply" in data1
        assert "memory" in data1
        assert len(data1["memory"]) == 2
        print("✅ Chat Interaction 1: PASS")
        
    except Exception as e:
        print(f"❌ Exception: {str(e)}")
        # Print stack trace
        import traceback
        traceback.print_exc()
        exit(1)

if __name__ == "__main__":
    print("🚀 Starting Google GenAI SDK Backend Validation...")
    test_chat_interaction()
    print("\n🎉 ALL TESTS PASSED SUCCESSFULLY!")
