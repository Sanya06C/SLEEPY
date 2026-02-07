from typing import Dict, List

class MemoryStore:
    def __init__(self):
        self.sessions: Dict[str, List[Dict[str, str]]] = {}

    def get(self, session_id: str) -> List[Dict[str, str]]:
        return self.sessions.get(session_id, [])

    def add(self, session_id: str, role: str, content: str):
        if session_id not in self.sessions:
            self.sessions[session_id] = []
        
        # Keep history manageable
        if len(self.sessions[session_id]) > 20:
            self.sessions[session_id] = self.sessions[session_id][-20:]
            
        self.sessions[session_id].append({
            "role": role,
            "content": content
        })

memory = MemoryStore()
