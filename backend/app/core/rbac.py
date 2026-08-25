from typing import List, Optional
from fastapi import HTTPException, status, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session

from app.database import get_db
from app.core.security import decode_access_token
from app.models.user import User, UserRole
from app.models.student import Student
from app.models.faculty import Faculty

security_bearer = HTTPBearer(auto_error=True)


class AuthenticatedUser:
    """Represents the authenticated context derived from JWT."""
    def __init__(
        self,
        user_id: int,
        email: str,
        full_name: str,
        role: UserRole,
        student_id: Optional[int] = None,
        faculty_id: Optional[int] = None,
        student_record: Optional[Student] = None,
        faculty_record: Optional[Faculty] = None,
    ):
        self.user_id = user_id
        self.email = email
        self.full_name = full_name
        self.role = role
        self.student_id = student_id
        self.faculty_id = faculty_id
        self.student_record = student_record
        self.faculty_record = faculty_record

    @property
    def is_student(self) -> bool:
        return self.role == UserRole.STUDENT

    @property
    def is_faculty(self) -> bool:
        return self.role == UserRole.FACULTY

    @property
    def is_admin(self) -> bool:
        return self.role == UserRole.ADMIN


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security_bearer),
    db: Session = Depends(get_db)
) -> AuthenticatedUser:
    """Dependency to retrieve and validate the current authenticated user from token."""
    token = credentials.credentials
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    user_id = payload.get("user_id")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication token missing user payload",
        )
    
    user = db.query(User).filter(User.id == user_id, User.is_active == True).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User account not found or deactivated",
        )
    
    student_record = None
    faculty_record = None
    student_id = None
    faculty_id = None

    if user.role == UserRole.STUDENT:
        student_record = db.query(Student).filter(Student.user_id == user.id).first()
        if student_record:
            student_id = student_record.id
    elif user.role == UserRole.FACULTY:
        faculty_record = db.query(Faculty).filter(Faculty.user_id == user.id).first()
        if faculty_record:
            faculty_id = faculty_record.id

    return AuthenticatedUser(
        user_id=user.id,
        email=user.email,
        full_name=user.full_name,
        role=user.role,
        student_id=student_id,
        faculty_id=faculty_id,
        student_record=student_record,
        faculty_record=faculty_record,
    )


class RoleChecker:
    """Dependency that enforces required roles on API routes."""
    def __init__(self, allowed_roles: List[UserRole]):
        self.allowed_roles = allowed_roles

    def __call__(self, current_user: AuthenticatedUser = Depends(get_current_user)) -> AuthenticatedUser:
        if current_user.role not in self.allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Access denied: Role '{current_user.role.value}' does not have permission for this resource."
            )
        return current_user


# Convenience role checkers
require_student = RoleChecker([UserRole.STUDENT, UserRole.ADMIN])
require_faculty = RoleChecker([UserRole.FACULTY, UserRole.ADMIN])
require_admin = RoleChecker([UserRole.ADMIN])
require_authenticated = RoleChecker([UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN])
