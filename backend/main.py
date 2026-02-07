from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from backend.services import get_available_brands_service, analyze_brand_service
from backend.models import UnifiedResponseSchema, ChatRequest, ChatResponse
from backend.chatbot import chatbot
from backend.forecasting import run_forecast, get_forecast_results
from typing import Optional

app = FastAPI(title="Trend Decline Intelligence Agent")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def health_check():
    return {"status": "Backend running", "mode": "Brand-Specific Trend Decline"}

@app.get("/available-brands")
async def get_available_brands():
    """
    Returns list of curated brands (H&M, Blinkit, Zomato, Crocs).
    """
    return get_available_brands_service()

@app.post("/analyze-brand/{brand_id}", response_model=UnifiedResponseSchema)
async def analyze_brand(brand_id: str):
    """
    Analyzes specific brand campaign trend using the Unified Intelligence Agent.
    """
    try:
        return analyze_brand_service(brand_id)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/chat", response_model=ChatResponse)
async def chat_with_ai(request: ChatRequest):
    """
    Chat with Featherless-powered AI assistant about campaign decline.
    """
    try:
        response_text = chatbot.chat(request.message, request.context)
        return ChatResponse(response=response_text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/forecast/run")
async def run_forecast_endpoint(brand_id: Optional[str] = None, periods: int = 5):
    """
    Run time-series forecasting on CSV data.
    """
    try:
        result = run_forecast(brand_id, periods)
        return {"status": "success", "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/forecast/results")
async def get_forecast_results_endpoint():
    """
    Get latest forecast results.
    """
    try:
        result = get_forecast_results()
        if result is None:
            raise HTTPException(status_code=404, detail="No forecast available. Run /forecast/run first.")
        return {"status": "success", "data": result}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
