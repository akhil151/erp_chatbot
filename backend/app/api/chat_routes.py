from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.chat import (
    ChatMessageRequest,
    ChatMessageResponse,
    ChatSessionSchema,
    ChatHistoryItem
)
from app.services.chat_service import ChatService
from app.models.chat import ChatSession, ChatMessage
from app.core.rbac import get_current_user, AuthenticatedUser

router = APIRouter(prefix="/chat", tags=["Chatbot"])

# ChatService instance
chat_service = ChatService()


@router.post("/message", response_model=ChatMessageResponse)
def send_chat_message(
    req: ChatMessageRequest,
    current_user: AuthenticatedUser = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Process natural language chat message through Intent Classifier, Entity Extractor,
    RBAC Authorization, Deterministic DB query, and Grounded Response generation.
    """
    result = chat_service.process_message(
        db=db,
        current_user=current_user,
        raw_message=req.message,
        session_id=req.session_id,
        reset_context=req.reset_context
    )
    return result


@router.get("/sessions", response_model=List[ChatSessionSchema])
def list_chat_sessions(
    current_user: AuthenticatedUser = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """List recent conversation sessions for the current user."""
    sessions = db.query(ChatSession).filter(
        ChatSession.user_id == current_user.user_id
    ).order_by(ChatSession.updated_at.desc()).limit(20).all()
    return sessions


@router.get("/sessions/{session_id}", response_model=ChatSessionSchema)
def get_chat_session(
    session_id: int,
    current_user: AuthenticatedUser = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get message history for a specific conversation session."""
    session = db.query(ChatSession).filter(
        ChatSession.id == session_id,
        ChatSession.user_id == current_user.user_id
    ).first()
    if not session:
        raise HTTPException(status_code=404, detail="Chat session not found")
    return session


@router.delete("/sessions/{session_id}")
def delete_chat_session(
    session_id: int,
    current_user: AuthenticatedUser = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a conversation session and its message history."""
    session = db.query(ChatSession).filter(
        ChatSession.id == session_id,
        ChatSession.user_id == current_user.user_id
    ).first()
    if not session:
        raise HTTPException(status_code=404, detail="Chat session not found")
    
    db.delete(session)
    db.commit()
    return {"status": "success", "message": "Conversation deleted"}
