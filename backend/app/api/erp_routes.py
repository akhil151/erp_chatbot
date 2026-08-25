from typing import Optional, Dict, Any
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.core.rbac import get_current_user, AuthenticatedUser, require_faculty, require_student, require_authenticated
from app.services.marks_service import MarksService
from app.services.attendance_service import AttendanceService
from app.services.fees_service import FeesService
from app.services.timetable_service import TimetableService
from app.services.profile_service import ProfileService
from app.services.subjects_service import SubjectsService
from app.services.faculty_service import FacultyService

router = APIRouter(prefix="/erp", tags=["ERP Direct Services"])


@router.get("/marks")
def get_marks(
    subject: Optional[str] = Query(None, description="Subject code or name"),
    exam: Optional[str] = Query(None, description="Exam type e.g. CIA1, CIA2"),
    register_number: Optional[str] = Query(None, description="Target student register number (Faculty/Admin only)"),
    semester: Optional[int] = Query(None, description="Semester filter"),
    current_user: AuthenticatedUser = Depends(require_authenticated),
    db: Session = Depends(get_db)
):
    """Retrieve marks records with RBAC scoping."""
    return MarksService.get_marks(
        db=db,
        current_user=current_user,
        subject_code=subject,
        exam_type=exam,
        target_register_number=register_number,
        semester=semester
    )


@router.get("/attendance")
def get_attendance(
    subject: Optional[str] = Query(None, description="Subject code or name"),
    register_number: Optional[str] = Query(None, description="Target student register number"),
    semester: Optional[int] = Query(None, description="Semester filter"),
    current_user: AuthenticatedUser = Depends(require_authenticated),
    db: Session = Depends(get_db)
):
    """Retrieve attendance records and percentage stats with RBAC scoping."""
    return AttendanceService.get_attendance(
        db=db,
        current_user=current_user,
        subject_code=subject,
        target_register_number=register_number,
        semester=semester
    )


@router.get("/fees")
def get_fees(
    fee_type: Optional[str] = Query(None, description="Fee category (Tuition, Hostel, Transport, etc.)"),
    status: Optional[str] = Query(None, description="Status filter (PAID, PENDING, OVERDUE)"),
    register_number: Optional[str] = Query(None, description="Target student register number (Admin only)"),
    current_user: AuthenticatedUser = Depends(require_authenticated),
    db: Session = Depends(get_db)
):
    """Retrieve fee ledger, payment receipts, and outstanding dues."""
    return FeesService.get_fees(
        db=db,
        current_user=current_user,
        fee_type=fee_type,
        status=status,
        target_register_number=register_number
    )


@router.get("/timetable")
def get_timetable(
    day: Optional[str] = Query(None, description="Day of week (Monday, Tuesday, etc.)"),
    period: Optional[int] = Query(None, description="Period number (1-8)"),
    department: Optional[str] = Query(None, description="Department filter (Admin only)"),
    semester: Optional[int] = Query(None, description="Semester filter (Admin only)"),
    section: Optional[str] = Query(None, description="Section filter (Admin only)"),
    current_user: AuthenticatedUser = Depends(require_authenticated),
    db: Session = Depends(get_db)
):
    """Retrieve daily or weekly class schedule."""
    return TimetableService.get_timetable(
        db=db,
        current_user=current_user,
        day_of_week=day,
        period_number=period,
        department=department,
        semester=semester,
        section=section
    )


@router.get("/profile")
def get_profile(
    register_number: Optional[str] = Query(None, description="Target student reg no (Admin/Faculty)"),
    employee_id: Optional[str] = Query(None, description="Target faculty employee ID (Admin)"),
    current_user: AuthenticatedUser = Depends(require_authenticated),
    db: Session = Depends(get_db)
):
    """Retrieve user academic and personal profile."""
    return ProfileService.get_profile(
        db=db,
        current_user=current_user,
        target_register_number=register_number,
        target_employee_id=employee_id
    )


@router.get("/subjects")
def get_subjects(
    department: Optional[str] = Query(None, description="Department filter"),
    semester: Optional[int] = Query(None, description="Semester filter"),
    search: Optional[str] = Query(None, description="Course search query"),
    current_user: AuthenticatedUser = Depends(require_authenticated),
    db: Session = Depends(get_db)
):
    """List course curriculum and subjects."""
    return SubjectsService.get_subjects(
        db=db,
        current_user=current_user,
        department=department,
        semester=semester,
        search_query=search
    )


@router.get("/faculty-classes")
def get_faculty_classes(
    department: Optional[str] = Query(None, description="Department filter"),
    semester: Optional[int] = Query(None, description="Semester filter"),
    current_user: AuthenticatedUser = Depends(require_faculty),
    db: Session = Depends(get_db)
):
    """Retrieve classes and courses assigned to faculty."""
    return FacultyService.get_faculty_classes(
        db=db,
        current_user=current_user,
        department=department,
        semester=semester
    )
