import os
from dotenv import load_dotenv
from pathlib import Path

# Load env from parent directory (or same directory if .env is there)
env_path = Path(__file__).resolve().parent.parent / '.env'
load_dotenv(dotenv_path=env_path)

class FeatherlessConfig:
    API_KEY = os.getenv("FEATHERLESS_API_KEY")
    BASE_URL = os.getenv("FEATHERLESS_BASE_URL", "https://api.featherless.ai/v1")
    MODEL = os.getenv("FEATHERLESS_MODEL", "mistralai/Mistral-7B-Instruct-v0.2")

    @classmethod
    def validate(cls):
        if not cls.API_KEY:
            print("WARNING: FEATHERLESS_API_KEY is missing. Analysis features will fail.")
