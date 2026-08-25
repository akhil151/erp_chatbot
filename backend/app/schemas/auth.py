from typing import Optional, List
from pydantic import BaseModel, EmailStr, ConfigDict
from datetime import datetime, date
from app.models.user import UserRole


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: int
    email: str
    full_name: str
    role: UserRole
    student_id: Optional[int] = None
    faculty_id: Optional[int] = None


class StudentProfileSchema(BaseModel):
    id: int
    register_number: str
    department: str
    semester: int
    section: str
    date_of_birth: Optional[date] = None
    contact_number: Optional[str] = None
    address: Optional[str] = None
    academic_year: str

    model_config = ConfigDict(from_attributes=True)


class FacultyProfileSchema(BaseModel):
    id: int
    employee_id: str
    department: str
    designation: str
    contact_number: Optional[str] = None
    qualification: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class UserProfileResponse(BaseModel):
    id: int
    email: str
    full_name: str
    role: UserRole
    is_active: bool
    created_at: datetime
    student_profile: Optional[StudentProfileSchema] = None
    faculty_profile: Optional[FacultyProfileSchema] = None

    model_config = ConfigDict(from_attributes=True)
