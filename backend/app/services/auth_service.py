from typing import Optional, Dict, Any
from sqlalchemy.orm import Session
from app.models.user import User, UserRole
from app.models.student import Student
from app.models.faculty import Faculty
from app.core.security import verify_password, create_access_token
from app.schemas.auth import TokenResponse, LoginRequest
from app.core.exceptions import ERPException


class AuthService:
    @staticmethod
    def authenticate_user(db: Session, login_data: LoginRequest) -> Optional[User]:
        """Authenticate user by email and password."""
        user = db.query(User).filter(User.email == login_data.email.lower().strip()).first()
        if not user or not user.is_active:
            return None
        if not verify_password(login_data.password, user.hashed_password):
            return None
        return user

    @staticmethod
    def create_token_for_user(db: Session, user: User) -> TokenResponse:
        """Create a signed JWT token response with user profile identifiers."""
        student_id = None
        faculty_id = None

        if user.role == UserRole.STUDENT:
            student_rec = db.query(Student).filter(Student.user_id == user.id).first()
            if student_rec:
                student_id = student_rec.id
        elif user.role == UserRole.FACULTY:
            faculty_rec = db.query(Faculty).filter(Faculty.user_id == user.id).first()
            if faculty_rec:
                faculty_id = faculty_rec.id

        token = create_access_token(
            subject=user.id,
            role=user.role.value,
            email=user.email,
            full_name=user.full_name,
            student_id=student_id,
            faculty_id=faculty_id
        )

        return TokenResponse(
            access_token=token,
            token_type="bearer",
            user_id=user.id,
            email=user.email,
            full_name=user.full_name,
            role=user.role,
            student_id=student_id,
            faculty_id=faculty_id
        )
