from fastapi import APIRouter
from app.api.auth_routes import router as auth_router
from app.api.chat_routes import router as chat_router
from app.api.erp_routes import router as erp_router
from app.api.admin_routes import router as admin_router
from app.api.health_routes import router as health_router

api_router = APIRouter()
api_router.include_router(auth_router)
api_router.include_router(chat_router)
api_router.include_router(erp_router)
api_router.include_router(admin_router)
api_router.include_router(health_router)

__all__ = ["api_router"]
