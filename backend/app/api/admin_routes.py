from typing import List, Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from app.core.rbac import require_admin, AuthenticatedUser
from app.models.user import User
from app.models.student import Student
from app.models.faculty import Faculty
from app.models.chat import AuditLog, ChatMessage

router = APIRouter(prefix="/admin", tags=["Admin Portal"])


@router.get("/audit-logs")
def get_audit_logs(
    limit: int = Query(50, ge=1, le=200),
    action: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    current_user: AuthenticatedUser = Depends(require_admin),
    db: Session = Depends(get_db)
):
    """Retrieve security audit logs (Admin only)."""
    query = db.query(AuditLog, User).outerjoin(User, AuditLog.user_id == User.id)
    if action:
        query = query.filter(AuditLog.action == action)
    if status:
        query = query.filter(AuditLog.status == status)
    
    logs = query.order_by(AuditLog.timestamp.desc()).limit(limit).all()
    
    records = []
    for log, u in logs:
        records.append({
            "id": log.id,
            "user_id": log.user_id,
            "user_name": u.full_name if u else "System/Anonymous",
            "action": log.action,
            "resource": log.resource,
            "status": log.status,
            "details": log.details,
            "ip_address": log.ip_address,
            "timestamp": log.timestamp
        })
    return {"records": records, "count": len(records)}


@router.get("/stats")
def get_system_stats(
    current_user: AuthenticatedUser = Depends(require_admin),
    db: Session = Depends(get_db)
):
    """Retrieve ERP system overview analytics (Admin only)."""
    total_users = db.query(User).count()
    total_students = db.query(Student).count()
    total_faculty = db.query(Faculty).count()
    total_messages = db.query(ChatMessage).count()
    total_audits = db.query(AuditLog).count()
    
    # Intent distribution
    intent_counts = db.query(
        ChatMessage.intent, func.count(ChatMessage.id)
    ).filter(ChatMessage.sender == "assistant").group_by(ChatMessage.intent).all()

    return {
        "total_users": total_users,
        "total_students": total_students,
        "total_faculty": total_faculty,
        "total_chat_messages": total_messages,
        "total_audit_events": total_audits,
        "intent_distribution": {intent or "UNKNOWN": count for intent, count in intent_counts}
    }


@router.get("/users")
def get_users_list(
    current_user: AuthenticatedUser = Depends(require_admin),
    db: Session = Depends(get_db)
):
    """Retrieve list of system users and active accounts."""
    users = db.query(User).limit(100).all()
    return [
        {
            "id": u.id,
            "email": u.email,
            "full_name": u.full_name,
            "role": u.role.value,
            "is_active": u.is_active,
            "created_at": u.created_at
        }
        for u in users
    ]
