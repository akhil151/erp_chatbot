from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.auth import LoginRequest, TokenResponse, UserProfileResponse
from app.services.auth_service import AuthService
from app.core.rbac import get_current_user, AuthenticatedUser
from app.core.logging import log_audit_event

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/login", response_model=TokenResponse)
def login(login_data: LoginRequest, db: Session = Depends(get_db)):
    """Authenticate user with email and password, returning a JWT token with profile role."""
    user = AuthService.authenticate_user(db, login_data)
    if not user:
        log_audit_event(
            db=db,
            action="LOGIN_FAILED",
            resource="AUTH",
            status="DENIED",
            details={"email": login_data.email}
        )
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    token_response = AuthService.create_token_for_user(db, user)
    
    log_audit_event(
        db=db,
        action="LOGIN_SUCCESS",
        resource="AUTH",
        status="SUCCESS",
        user_id=user.id,
        details={"role": user.role.value}
    )
    
    return token_response


@router.get("/me", response_model=UserProfileResponse)
def get_current_user_profile(
    current_user: AuthenticatedUser = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Retrieve full profile details of current authenticated user."""
    from app.models.user import User
    user = db.query(User).filter(User.id == current_user.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user
