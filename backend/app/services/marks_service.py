from typing import List, Optional, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.mark import Mark
from app.models.student import Student
from app.models.subject import Subject
from app.models.faculty_class import FacultyClass
from app.core.rbac import AuthenticatedUser, UserRole
from app.core.exceptions import UnauthorizedAccessException, ResourceNotFoundException


class MarksService:
    @staticmethod
    def get_marks(
        db: Session,
        current_user: AuthenticatedUser,
        subject_id: Optional[int] = None,
        subject_code: Optional[str] = None,
        exam_type: Optional[str] = None,
        target_register_number: Optional[str] = None,
        semester: Optional[int] = None
    ) -> Dict[str, Any]:
        """
        Secure deterministic retrieval of marks with strict RBAC.
        Returns structured dictionary containing records, summary statistics, and query metadata.
        """
        # Determine target student ID based on RBAC
        effective_student_id = None
        target_student = None

        if current_user.role == UserRole.STUDENT:
            if not current_user.student_id:
                raise ResourceNotFoundException("Student profile record not found for this user account.")
            
            # Security verification: If a register number was mentioned, verify it's the student's own
            if target_register_number:
                student_rec = db.query(Student).filter(Student.id == current_user.student_id).first()
                if student_rec and student_rec.register_number.lower() != target_register_number.lower().strip():
                    raise UnauthorizedAccessException("You are not authorized to view marks for other students.")
            
            effective_student_id = current_user.student_id
            target_student = current_user.student_record

        elif current_user.role == UserRole.FACULTY:
            # Faculty querying student marks
            if target_register_number:
                target_student = db.query(Student).filter(
                    func.lower(Student.register_number) == target_register_number.lower().strip()
                ).first()
                if not target_student:
                    raise ResourceNotFoundException(f"Student with register number '{target_register_number}' not found.")
                
                # Check faculty authorization: Must teach a class/section that this student belongs to
                faculty_teaches_section = db.query(FacultyClass).filter(
                    FacultyClass.faculty_id == current_user.faculty_id,
                    FacultyClass.department == target_student.department,
                    FacultyClass.semester == target_student.semester,
                    FacultyClass.section == target_student.section
                ).first()
                
                if not faculty_teaches_section:
                    raise UnauthorizedAccessException(
                        f"You are not assigned to teach student {target_register_number} ({target_student.department} Sem {target_student.semester}-{target_student.section})."
                    )
                effective_student_id = target_student.id
            else:
                # Faculty without target student - could be requesting overall marks for their class
                # Return marks for all students in faculty's assigned subject/section
                faculty_classes = db.query(FacultyClass).filter(FacultyClass.faculty_id == current_user.faculty_id).all()
                if not faculty_classes:
                    return {"records": [], "count": 0, "summary": "No classes assigned to you."}
                
                subject_ids = [fc.subject_id for fc in faculty_classes]
                query = db.query(Mark, Student, Subject).join(Student, Mark.student_id == Student.id).join(Subject, Mark.subject_id == Subject.id)
                query = query.filter(Mark.subject_id.in_(subject_ids))
                if exam_type:
                    query = query.filter(func.lower(Mark.exam_type) == exam_type.lower())
                
                results = query.limit(50).all()
                records = []
                for mark, st, sub in results:
                    records.append({
                        "id": mark.id,
                        "student_register_number": st.register_number,
                        "student_name": st.user.full_name if st.user else "Unknown",
                        "subject_code": sub.code,
                        "subject_name": sub.name,
                        "exam_type": mark.exam_type,
                        "score": mark.score,
                        "max_marks": mark.max_marks,
                        "percentage": round((mark.score / mark.max_marks) * 100, 2) if mark.max_marks > 0 else 0,
                        "grade": mark.grade,
                        "remarks": mark.remarks
                    })
                return {
                    "records": records,
                    "count": len(records),
                    "is_faculty_view": True,
                    "exam_type": exam_type
                }

        elif current_user.role == UserRole.ADMIN:
            if target_register_number:
                target_student = db.query(Student).filter(
                    func.lower(Student.register_number) == target_register_number.lower().strip()
                ).first()
                if not target_student:
                    raise ResourceNotFoundException(f"Student with register number '{target_register_number}' not found.")
                effective_student_id = target_student.id

        # Build parameterized query for student's marks
        query = db.query(Mark, Subject, Student).join(
            Subject, Mark.subject_id == Subject.id
        ).join(
            Student, Mark.student_id == Student.id
        )

        if effective_student_id:
            query = query.filter(Mark.student_id == effective_student_id)

        if subject_id:
            query = query.filter(Mark.subject_id == subject_id)
        elif subject_code:
            query = query.filter(
                (func.lower(Subject.code) == subject_code.lower().strip()) |
                (func.lower(Subject.short_name) == subject_code.lower().strip()) |
                (func.lower(Subject.name).ilike(f"%{subject_code.strip()}%"))
            )

        if exam_type:
            query = query.filter(func.lower(Mark.exam_type) == exam_type.lower().strip())

        if semester:
            query = query.filter(Subject.semester == semester)

        marks_list = query.all()

        records = []
        total_score = 0.0
        total_max = 0.0

        for mark, sub, st in marks_list:
            pct = round((mark.score / mark.max_marks) * 100, 2) if mark.max_marks > 0 else 0.0
            total_score += mark.score
            total_max += mark.max_marks
            records.append({
                "id": mark.id,
                "student_id": mark.student_id,
                "student_register_number": st.register_number,
                "student_name": st.user.full_name if st.user else "Student",
                "subject_id": sub.id,
                "subject_code": sub.code,
                "subject_name": sub.name,
                "exam_type": mark.exam_type,
                "score": mark.score,
                "max_marks": mark.max_marks,
                "percentage": pct,
                "grade": mark.grade,
                "remarks": mark.remarks,
                "exam_date": str(mark.exam_date) if mark.exam_date else None
            })

        overall_percentage = round((total_score / total_max) * 100, 2) if total_max > 0 else 0.0

        return {
            "records": records,
            "count": len(records),
            "overall_average": overall_percentage,
            "filter_subject": subject_code,
            "filter_exam": exam_type,
            "filter_semester": semester,
            "student_name": current_user.full_name if current_user.role == UserRole.STUDENT else (target_student.user.full_name if target_student and target_student.user else None)
        }
