import logging
import json
import sys
from typing import Optional, Dict, Any
from datetime import datetime
from sqlalchemy.orm import Session
from app.models.chat import AuditLog

# Configure Root Logger
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s - %(message)s",
    handlers=[logging.StreamHandler(sys.stdout)]
)

logger = logging.getLogger("college_erp")


def log_audit_event(
    db: Session,
    action: str,
    resource: str,
    status: str,
    user_id: Optional[int] = None,
    details: Optional[Dict[str, Any]] = None,
    ip_address: Optional[str] = None
) -> None:
    """Safely log security and ERP access events to database and stdout without recording secrets."""
    # Sanitize details to guarantee no passwords/tokens are logged
    sanitized_details = {}
    if details:
        for k, v in details.items():
            if any(secret_term in k.lower() for secret_term in ["password", "token", "secret", "key"]):
                sanitized_details[k] = "[REDACTED]"
            else:
                sanitized_details[k] = v

    try:
        audit_entry = AuditLog(
            user_id=user_id,
            action=action,
            resource=resource,
            status=status,
            details=sanitized_details,
            ip_address=ip_address,
            timestamp=datetime.utcnow()
        )
        db.add(audit_entry)
        db.commit()
    except Exception as e:
        logger.error(f"Failed to write audit log to DB: {e}")
        db.rollback()

    logger.info(
        f"[AUDIT] action={action} resource={resource} status={status} user_id={user_id} details={sanitized_details}"
    )
