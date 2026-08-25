import pytest
from app.models import User, Student
from app.core.rbac import AuthenticatedUser
from app.services.marks_service import MarksService
from app.services.attendance_service import AttendanceService
from app.services.fees_service import FeesService
from app.services.timetable_service import TimetableService
from app.services.profile_service import ProfileService


def test_marks_service_student(db):
    user = db.query(User).filter(User.email == "arun.student@college.edu").first()
    student = db.query(Student).filter(Student.user_id == user.id).first()
    auth_user = AuthenticatedUser(
        user_id=user.id,
        email=user.email,
        full_name=user.full_name,
        role=user.role,
        student_id=student.id,
        student_record=student
    )
    
    result = MarksService.get_marks(db, auth_user, subject_code="Engineering Physics", exam_type="CIA2")
    assert result["count"] == 1
    assert result["records"][0]["score"] == 91.0
    assert result["records"][0]["grade"] == "A+"


def test_attendance_service_student(db):
    user = db.query(User).filter(User.email == "arun.student@college.edu").first()
    student = db.query(Student).filter(Student.user_id == user.id).first()
    auth_user = AuthenticatedUser(
        user_id=user.id,
        email=user.email,
        full_name=user.full_name,
        role=user.role,
        student_id=student.id,
        student_record=student
    )
    
    result = AttendanceService.get_attendance(db, auth_user)
    assert result["count"] >= 5
    assert result["overall_percentage"] > 75.0
    assert result["is_eligible_for_exams"] is True


def test_fees_service_student(db):
    user = db.query(User).filter(User.email == "arun.student@college.edu").first()
    student = db.query(Student).filter(Student.user_id == user.id).first()
    auth_user = AuthenticatedUser(
        user_id=user.id,
        email=user.email,
        full_name=user.full_name,
        role=user.role,
        student_id=student.id,
        student_record=student
    )
    
    result = FeesService.get_fees(db, auth_user, status="PENDING")
    assert result["count"] >= 1
    assert result["total_balance"] == 28500.0


def test_timetable_service_student(db):
    user = db.query(User).filter(User.email == "arun.student@college.edu").first()
    student = db.query(Student).filter(Student.user_id == user.id).first()
    auth_user = AuthenticatedUser(
        user_id=user.id,
        email=user.email,
        full_name=user.full_name,
        role=user.role,
        student_id=student.id,
        student_record=student
    )
    
    result = TimetableService.get_timetable(db, auth_user, day_of_week="Monday")
    assert result["count"] == 5
    assert result["records"][0]["period_number"] == 1
