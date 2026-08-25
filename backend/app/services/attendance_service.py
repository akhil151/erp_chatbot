from typing import Optional, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.attendance import Attendance
from app.models.student import Student
from app.models.subject import Subject
from app.models.faculty_class import FacultyClass
from app.core.rbac import AuthenticatedUser, UserRole
from app.core.exceptions import UnauthorizedAccessException, ResourceNotFoundException


class AttendanceService:
    @staticmethod
    def get_attendance(
        db: Session,
        current_user: AuthenticatedUser,
        subject_id: Optional[int] = None,
        subject_code: Optional[str] = None,
        target_register_number: Optional[str] = None,
        semester: Optional[int] = None
    ) -> Dict[str, Any]:
        """
        Secure deterministic retrieval of attendance records with RBAC scoping and status calculation.
        """
        effective_student_id = None
        target_student = None

        if current_user.role == UserRole.STUDENT:
            if not current_user.student_id:
                raise ResourceNotFoundException("Student profile record not found for this user account.")
            
            if target_register_number:
                student_rec = db.query(Student).filter(Student.id == current_user.student_id).first()
                if student_rec and student_rec.register_number.lower() != target_register_number.lower().strip():
                    raise UnauthorizedAccessException("You are not authorized to view attendance for other students.")
            
            effective_student_id = current_user.student_id
            target_student = current_user.student_record

        elif current_user.role == UserRole.FACULTY:
            if target_register_number:
                target_student = db.query(Student).filter(
                    func.lower(Student.register_number) == target_register_number.lower().strip()
                ).first()
                if not target_student:
                    raise ResourceNotFoundException(f"Student with register number '{target_register_number}' not found.")
                
                # Verify faculty authorization
                faculty_teaches_section = db.query(FacultyClass).filter(
                    FacultyClass.faculty_id == current_user.faculty_id,
                    FacultyClass.department == target_student.department,
                    FacultyClass.semester == target_student.semester,
                    FacultyClass.section == target_student.section
                ).first()
                
                if not faculty_teaches_section:
                    raise UnauthorizedAccessException(
                        f"You are not assigned to teach student {target_register_number}."
                    )
                effective_student_id = target_student.id
            else:
                # Faculty view of attendance across their assigned classes
                faculty_classes = db.query(FacultyClass).filter(FacultyClass.faculty_id == current_user.faculty_id).all()
                if not faculty_classes:
                    return {"records": [], "count": 0, "summary": "No classes assigned to you."}
                
                subject_ids = [fc.subject_id for fc in faculty_classes]
                query = db.query(Attendance, Student, Subject).join(
                    Student, Attendance.student_id == Student.id
                ).join(
                    Subject, Attendance.subject_id == Subject.id
                ).filter(Attendance.subject_id.in_(subject_ids))
                
                results = query.limit(50).all()
                records = []
                for att, st, sub in results:
                    status_label = "Good" if att.percentage >= 75.0 else ("Warning" if att.percentage >= 65.0 else "Critical")
                    records.append({
                        "id": att.id,
                        "student_register_number": st.register_number,
                        "student_name": st.user.full_name if st.user else "Student",
                        "subject_code": sub.code,
                        "subject_name": sub.name,
                        "total_classes": att.total_classes,
                        "attended_classes": att.attended_classes,
                        "percentage": round(att.percentage, 2),
                        "status": status_label
                    })
                return {
                    "records": records,
                    "count": len(records),
                    "is_faculty_view": True
                }

        elif current_user.role == UserRole.ADMIN:
            if target_register_number:
                target_student = db.query(Student).filter(
                    func.lower(Student.register_number) == target_register_number.lower().strip()
                ).first()
                if not target_student:
                    raise ResourceNotFoundException(f"Student with register number '{target_register_number}' not found.")
                effective_student_id = target_student.id

        # Query attendance records
        query = db.query(Attendance, Subject, Student).join(
            Subject, Attendance.subject_id == Subject.id
        ).join(
            Student, Attendance.student_id == Student.id
        )

        if effective_student_id:
            query = query.filter(Attendance.student_id == effective_student_id)

        if subject_id:
            query = query.filter(Attendance.subject_id == subject_id)
        elif subject_code:
            query = query.filter(
                (func.lower(Subject.code) == subject_code.lower().strip()) |
                (func.lower(Subject.short_name) == subject_code.lower().strip()) |
                (func.lower(Subject.name).ilike(f"%{subject_code.strip()}%"))
            )

        if semester:
            query = query.filter(Subject.semester == semester)

        attendance_list = query.all()

        records = []
        total_held = 0
        total_attended = 0

        for att, sub, st in attendance_list:
            total_held += att.total_classes
            total_attended += att.attended_classes
            
            if att.percentage >= 75.0:
                status_label = "Good"
            elif att.percentage >= 65.0:
                status_label = "Shortage Warning (<75%)"
            else:
                status_label = "Critical Shortage (<65%)"

            records.append({
                "id": att.id,
                "student_id": att.student_id,
                "student_register_number": st.register_number,
                "student_name": st.user.full_name if st.user else "Student",
                "subject_id": sub.id,
                "subject_code": sub.code,
                "subject_name": sub.name,
                "total_classes": att.total_classes,
                "attended_classes": att.attended_classes,
                "percentage": round(att.percentage, 2),
                "status": status_label,
                "last_updated": str(att.last_updated) if att.last_updated else None
            })

        overall_percentage = round((total_attended / total_held) * 100, 2) if total_held > 0 else 0.0
        
        return {
            "records": records,
            "count": len(records),
            "total_classes_held": total_held,
            "total_classes_attended": total_attended,
            "overall_percentage": overall_percentage,
            "is_eligible_for_exams": overall_percentage >= 75.0,
            "filter_subject": subject_code,
            "student_name": current_user.full_name if current_user.role == UserRole.STUDENT else (target_student.user.full_name if target_student and target_student.user else None)
        }
