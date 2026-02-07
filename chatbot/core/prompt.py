from typing import List, Dict

SYSTEM_PROMPT = """
You are an expert AI trend analyst.
You analyze market trends, detect decline signals,
and provide clear, structured insights.
"""

def build_prompt(user_input: str, history: List[Dict[str, str]]) -> str:
    """
    Constructs a deterministic prompt.
    """
    prompt = SYSTEM_PROMPT.strip() + "\n\n"

    for msg in history:
        role = msg.get("role", "").upper()
        content = msg.get("content", "")
        if role == "ASSISTANT":
            role = "MODEL"
        prompt += f"{role}: {content}\n"

    prompt += f"\nUSER: {user_input}\nMODEL:"
    return prompt
