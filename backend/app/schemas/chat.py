from typing import Optional, Dict, Any, List
from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime


class ChatMessageRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)
    session_id: Optional[int] = None
    reset_context: bool = False


class IntentDebugInfo(BaseModel):
    detected_intent: str
    confidence: float
    extracted_entities: Dict[str, Any]
    context_slots_used: Dict[str, Any]
    service_called: Optional[str] = None
    was_authorized: bool = True
    latency_ms: float = 0.0


class ChatMessageResponse(BaseModel):
    session_id: int
    message_id: int
    response: str
    intent: str
    confidence: float
    entities: Dict[str, Any]
    authorized: bool
    data: Optional[Dict[str, Any]] = None
    suggested_followups: List[str] = []
    debug: Optional[IntentDebugInfo] = None
    created_at: datetime


class ChatHistoryItem(BaseModel):
    id: int
    sender: str
    content: str
    intent: Optional[str] = None
    confidence: Optional[float] = None
    entities: Optional[Dict[str, Any]] = None
    structured_data: Optional[Dict[str, Any]] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ChatSessionSchema(BaseModel):
    id: int
    user_id: int
    title: str
    created_at: datetime
    updated_at: datetime
    messages: List[ChatHistoryItem] = []

    model_config = ConfigDict(from_attributes=True)
