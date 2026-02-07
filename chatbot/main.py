from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional

from chatbot.core.config import Config
from chatbot.core.llm import llm_client
from chatbot.core.memory import memory

Config.validate()



app = FastAPI(title="Gemini Flash Chatbot")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from chatbot.routers import analysis
app.include_router(analysis.router)

class ChatRequest(BaseModel):


    session_id: str
    message: str

class ChatResponse(BaseModel):
    reply: str
    memory: List[Dict[str, str]]

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(req: ChatRequest):
    try:
        history = memory.get(req.session_id)
        reply = llm_client.generate_reply(req.message, history)
        
        memory.add(req.session_id, "user", req.message)
        memory.add(req.session_id, "assistant", reply)
        
        return ChatResponse(
            reply=reply,
            memory=memory.get(req.session_id)
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
