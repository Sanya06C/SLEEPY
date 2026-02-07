import requests
import json

BASE_URL = "http://localhost:8000"

print("=" * 60)
print("END-TO-END SYSTEM VERIFICATION")
print("=" * 60)

# 1. Check Backend Health
print("\n1. Backend Health Check...")
try:
    r = requests.get(f"{BASE_URL}/")
    print(f"   ✅ Backend running: {r.json()['status']}")
except Exception as e:
    print(f"   ❌ Backend failed: {e}")
    exit(1)

# 2. Fetch Available Brands
print("\n2. Fetching Available Brands...")
try:
    r = requests.get(f"{BASE_URL}/available-brands")
    brands = r.json()['brands']
    print(f"   ✅ Found {len(brands)} brands:")
    for b in brands:
        print(f"      - {b['name']} (ID: {b['id']})")
except Exception as e:
    print(f"   ❌ Failed to fetch brands: {e}")
    exit(1)

# 3. Test Analysis for First Brand
print(f"\n3. Testing Analysis for: {brands[0]['name']}...")
try:
    brand_id = brands[0]['id']
    r = requests.post(f"{BASE_URL}/analyze-brand/{brand_id}")
    result = r.json()
    
    print(f"   ✅ Analysis successful:")
    print(f"      Campaign: {result['campaign_name']}")
    print(f"      Decline Probability: {result['decline_probability']:.2%}")
    print(f"      Lifecycle Stage: {result['lifecycle_stage']}")
    print(f"      Health Score: {result['health_score']:.1f}/100")
    print(f"      Explanation: {result['explainable_insights'][:80]}...")
    print(f"      Graph Data Points: {len(result['graph_data']['engagement_trend'])}")
    
    # Validate all required fields
    required_fields = ['brand_name', 'campaign_name', 'decline_probability', 
                      'lifecycle_stage', 'health_score', 'collapse_eta_days',
                      'decline_drivers', 'explainable_insights', 'graph_data']
    missing = [f for f in required_fields if f not in result]
    if missing:
        print(f"   ❌ Missing fields: {missing}")
        exit(1)
    else:
        print(f"   ✅ All required fields present")
        
except Exception as e:
    print(f"   ❌ Analysis failed: {e}")
    exit(1)

# Final Verdict
print("\n" + "=" * 60)
print("SYSTEM STATUS: OPERATIONAL ✅")
print("=" * 60)
print("\nFrontend: http://localhost:8501")
print("Backend API: http://localhost:8000")
print("API Docs: http://localhost:8000/docs")
print("\n🚀 System is READY FOR DEMO")
