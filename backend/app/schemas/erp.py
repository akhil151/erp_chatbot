from typing import Optional, List
from pydantic import BaseModel, ConfigDict
from datetime import date, datetime


class SubjectSchema(BaseModel):
    id: int
    code: str
    name: str
    short_name: Optional[str] = None
    department: str
    semester: int
    credits: int

    model_config = ConfigDict(from_attributes=True)


class MarkSchema(BaseModel):
    id: int
    student_id: int
    subject_code: str
    subject_name: str
    exam_type: str
    score: float
    max_marks: float
    percentage: float
    grade: Optional[str] = None
    remarks: Optional[str] = None
    exam_date: Optional[date] = None

    model_config = ConfigDict(from_attributes=True)


class AttendanceSchema(BaseModel):
    id: int
    student_id: int
    subject_code: str
    subject_name: str
    total_classes: int
    attended_classes: int
    percentage: float
    status: str
    last_updated: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)


class FeeSchema(BaseModel):
    id: int
    student_id: int
    fee_type: str
    academic_term: str
    amount_due: float
    amount_paid: float
    balance_amount: float
    due_date: date
    status: str
    payment_date: Optional[date] = None
    transaction_id: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class TimetableSlotSchema(BaseModel):
    id: int
    department: str
    semester: int
    section: str
    day_of_week: str
    period_number: int
    start_time: str
    end_time: str
    subject_code: str
    subject_name: str
    faculty_name: Optional[str] = None
    room_number: str

    model_config = ConfigDict(from_attributes=True)


class FacultyClassSchema(BaseModel):
    id: int
    faculty_id: int
    faculty_name: str
    subject_code: str
    subject_name: str
    department: str
    semester: int
    section: str
    academic_year: str
    enrolled_students_count: Optional[int] = 0

    model_config = ConfigDict(from_attributes=True)
