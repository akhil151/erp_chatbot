from typing import Optional, Dict, Any, List
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.faculty_class import FacultyClass
from app.models.faculty import Faculty
from app.models.student import Student
from app.models.subject import Subject
from app.models.user import User
from app.core.rbac import AuthenticatedUser, UserRole
from app.core.exceptions import UnauthorizedAccessException, ResourceNotFoundException


class FacultyService:
    @staticmethod
    def get_faculty_classes(
        db: Session,
        current_user: AuthenticatedUser,
        target_employee_id: Optional[str] = None,
        department: Optional[str] = None,
        semester: Optional[int] = None
    ) -> Dict[str, Any]:
        """
        Secure retrieval of assigned faculty classes and courses.
        """
        if current_user.role == UserRole.STUDENT:
            raise UnauthorizedAccessException("Students are not authorized to view faculty class assignments.")

        query = db.query(FacultyClass, Faculty, Subject, User).join(
            Faculty, FacultyClass.faculty_id == Faculty.id
        ).join(
            Subject, FacultyClass.subject_id == Subject.id
        ).join(
            User, Faculty.user_id == User.id
        )

        if current_user.role == UserRole.FACULTY:
            if not current_user.faculty_id:
                raise ResourceNotFoundException("Faculty profile not found.")
            query = query.filter(FacultyClass.faculty_id == current_user.faculty_id)

        elif current_user.role == UserRole.ADMIN:
            if target_employee_id:
                query = query.filter(func.lower(Faculty.employee_id) == target_employee_id.lower().strip())
            if department:
                query = query.filter(FacultyClass.department.ilike(f"%{department}%"))
            if semester:
                query = query.filter(FacultyClass.semester == semester)

        classes = query.all()

        records = []
        for fc, fac, sub, u in classes:
            # Count students enrolled in this section
            student_count = db.query(Student).filter(
                Student.department == fc.department,
                Student.semester == fc.semester,
                Student.section == fc.section
            ).count()

            records.append({
                "id": fc.id,
                "faculty_id": fac.id,
                "employee_id": fac.employee_id,
                "faculty_name": u.full_name,
                "subject_code": sub.code,
                "subject_name": sub.name,
                "department": fc.department,
                "semester": fc.semester,
                "section": fc.section,
                "academic_year": fc.academic_year,
                "enrolled_students_count": student_count
            })

        return {
            "records": records,
            "count": len(records)
        }

    @staticmethod
    def get_students_for_faculty(
        db: Session,
        current_user: AuthenticatedUser,
        subject_code: Optional[str] = None,
        section: Optional[str] = None,
        semester: Optional[int] = None
    ) -> Dict[str, Any]:
        """
        Retrieve list of students enrolled in classes taught by the faculty.
        """
        if current_user.role == UserRole.STUDENT:
            raise UnauthorizedAccessException("Students cannot list class rosters.")

        if current_user.role == UserRole.FACULTY:
            # Find classes taught by this faculty
            fc_query = db.query(FacultyClass).filter(FacultyClass.faculty_id == current_user.faculty_id)
            if section:
                fc_query = fc_query.filter(func.lower(FacultyClass.section) == section.lower().strip())
            if semester:
                fc_query = fc_query.filter(FacultyClass.semester == semester)
            
            assigned_classes = fc_query.all()
            if not assigned_classes:
                return {"records": [], "count": 0, "message": "No assigned classes match criteria."}

            # Gather all department, semester, section combos
            filters = []
            for ac in assigned_classes:
                students = db.query(Student, User).join(User, Student.user_id == User.id).filter(
                    Student.department == ac.department,
                    Student.semester == ac.semester,
                    Student.section == ac.section
                ).all()
                for st, u in students:
                    filters.append({
                        "student_id": st.id,
                        "register_number": st.register_number,
                        "full_name": u.full_name,
                        "department": st.department,
                        "semester": st.semester,
                        "section": st.section,
                        "contact_number": st.contact_number
                    })

            # Deduplicate by register number
            unique_students = {s["register_number"]: s for s in filters}.values()
            return {
                "records": list(unique_students),
                "count": len(unique_students)
            }

        elif current_user.role == UserRole.ADMIN:
            st_query = db.query(Student, User).join(User, Student.user_id == User.id)
            if semester:
                st_query = st_query.filter(Student.semester == semester)
            if section:
                st_query = st_query.filter(func.lower(Student.section) == section.lower().strip())
            
            students = st_query.limit(100).all()
            records = [
                {
                    "student_id": st.id,
                    "register_number": st.register_number,
                    "full_name": u.full_name,
                    "department": st.department,
                    "semester": st.semester,
                    "section": st.section,
                    "contact_number": st.contact_number
                }
                for st, u in students
            ]
            return {"records": records, "count": len(records)}

        return {"records": [], "count": 0}
