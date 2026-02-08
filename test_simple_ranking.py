import requests
import json
import time

url = "http://localhost:8000/analyze-brand/Blinkit"
headers = {"Content-Type": "application/json"}

try:
    print("Testing Blinkit analysis with SIMPLIFIED TREND LIST...")
    start_time = time.time()
    response = requests.post(url, headers=headers, timeout=45)
    duration = time.time() - start_time
    
    print(f"Status: {response.status_code} (Time: {duration:.1f}s)\n")
    
    if response.status_code == 200:
        data = response.json()
        insights = data.get("explainable_insights", "")
        
        print("=" * 60)
        print("EXPLAINABLE INSIGHTS:")
        print("=" * 60)
        print(insights)
        print("\n" + "=" * 60)
        
        # Check if it's a list
        if "•" in insights or "*" in insights or "-" in insights:
            print("\n✅ SUCCESS: Analysis looks like a list!")
        
        # Check if graph data is removed (by checking if key exists in response)
        if "graph_data" not in data:
             print("✅ SUCCESS: Graph data removed!")
        else:
             print("⚠️  WARNING: graph_data still present in response")
            
    else:
        print(f"Error: {response.text}")
        
except Exception as e:
    print(f"Failed: {e}")
