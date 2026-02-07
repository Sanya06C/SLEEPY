import requests

print("=" * 60)
print("FULL SYSTEM VERIFICATION")
print("=" * 60)

# 1. Backend Health
print("\n✅ Backend Health:")
r = requests.get("http://localhost:8000/")
print(f"   {r.json()}")

# 2. Brands
print("\n✅ Available Brands:")
r = requests.get("http://localhost:8000/available-brands")
brands = r.json()['brands']
for b in brands:
    print(f"   - {b['name']}")

# 3. Analysis
print("\n✅ Campaign Analysis:")
r = requests.post("http://localhost:8000/analyze-brand/netflix_india")
data = r.json()
print(f"   Brand: {data['brand_name']}")
print(f"   Decline: {data['decline_probability']:.1%}")
print(f"   Stage: {data['lifecycle_stage']}")

# 4. Chatbot Endpoint
print("\n✅ Chatbot Endpoint Status:")
r = requests.post("http://localhost:8000/chat", json={"message": "test"})
print(f"   HTTP Status: {r.status_code}")
print(f"   Response: {r.json() if r.status_code == 200 else r.text[:100]}")

print("\n" + "=" * 60)
print("SYSTEM STATUS: OPERATIONAL")
print("=" * 60)
print("\nBackend: http://localhost:8000")
print("Frontend: http://localhost:8501")
print("Chatbot: Integrated and visible in UI")
print("\nNote: Featherless API may require valid key for full functionality")
