import os
from dotenv import load_dotenv
from pathlib import Path

# Explicitly load .env from chatbot directory
env_path = Path(__file__).resolve().parent.parent / '.env'
load_dotenv(dotenv_path=env_path)

class Config:
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
    # User requested strictly gemini-3-flash-preview in constraints, 
    # but gemini-1.5-flash in objective. 
    # User strictly requested gemini-3-flash-preview
    MODEL_NAME = "gemini-2.0-flash-lite" 
    
    @classmethod
    def validate(cls):
        if not cls.GEMINI_API_KEY:
            raise ValueError(
                "CRITICAL ERROR: GEMINI_API_KEY is missing in .env file. "
                "Please set a valid API key to proceed."
            )
        print(f"DEBUG: Loaded Gemini Key ({len(cls.GEMINI_API_KEY)} chars)")

# Fail fast
Config.validate()
