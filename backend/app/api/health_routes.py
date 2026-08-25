import time
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.database import get_db
from app.config import settings

router = APIRouter(tags=["Health"])

START_TIME = time.time()


@router.get("/health")
def health_check(db: Session = Depends(get_db)):
    """Health check endpoint for production deployment monitoring and uptime verification."""
    db_status = "healthy"
    try:
        db.execute(text("SELECT 1"))
    except Exception as e:
        db_status = f"unhealthy: {str(e)}"

    return {
        "status": "healthy" if db_status == "healthy" else "degraded",
        "service": settings.PROJECT_NAME,
        "environment": settings.ENVIRONMENT,
        "database": db_status,
        "ai_model": settings.EMBEDDING_MODEL_NAME,
        "uptime_seconds": round(time.time() - START_TIME, 2),
        "version": "1.0.0"
    }
