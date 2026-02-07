from fastapi.testclient import TestClient
from chatbot.main import app
import os

client = TestClient(app)

def test_analysis_endpoints():
    print("🚀 Starting Featherless Analysis Validation...")
    
    # Test 1: Get Brands
    print("Testing GET /analysis/brands...")
    try:
        response = client.get("/analysis/brands")
        if response.status_code == 200:
            print(f"✅ /analysis/brands passed: {response.json()}")
        else:
            print(f"❌ /analysis/brands failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Exception: {e}")

    # Test 2: Run Analysis with Company Name
    print("Testing POST /analysis/run (Company: Blinkit)...")
    payload_run = {
        "company_name": "Blinkit"
    }
    try:
        response = client.post("/analysis/run", json=payload_run)
        if response.status_code == 200:
            data = response.json()
            print("✅ /analysis/run passed")
            print(f"Explanation Preview: {data.get('explanation')[:100]}...")
            if data.get('status') == 'failed':
                print(f"⚠️ Analysis status: {data.get('status')} (Expected due to invalid key)")
        else:
            print(f"❌ /analysis/run failed: {response.status_code} - {response.text}")
    except Exception as e:
        print(f"❌ Exception: {e}")

if __name__ == "__main__":
    test_analysis_endpoints()
