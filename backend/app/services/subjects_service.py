from typing import Optional, Dict, Any, List
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.subject import Subject
from app.models.student import Student
from app.core.rbac import AuthenticatedUser, UserRole


class SubjectsService:
    @staticmethod
    def get_subjects(
        db: Session,
        current_user: AuthenticatedUser,
        department: Optional[str] = None,
        semester: Optional[int] = None,
        search_query: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Secure retrieval of subjects/courses.
        """
        query = db.query(Subject)

        if current_user.role == UserRole.STUDENT and current_user.student_record:
            st = current_user.student_record
            # By default for student, filter to their department & semester unless semester is explicitly requested
            eff_dept = department or st.department
            eff_sem = semester or st.semester
            query = query.filter(
                func.lower(Subject.department) == eff_dept.lower(),
                Subject.semester == eff_sem
            )
        else:
            if department:
                query = query.filter(Subject.department.ilike(f"%{department}%"))
            if semester:
                query = query.filter(Subject.semester == semester)

        if search_query:
            query = query.filter(
                (Subject.code.ilike(f"%{search_query}%")) |
                (Subject.name.ilike(f"%{search_query}%")) |
                (Subject.short_name.ilike(f"%{search_query}%"))
            )

        subjects = query.order_by(Subject.semester, Subject.code).all()

        records = [
            {
                "id": s.id,
                "code": s.code,
                "name": s.name,
                "short_name": s.short_name,
                "department": s.department,
                "semester": s.semester,
                "credits": s.credits
            }
            for s in subjects
        ]

        return {
            "records": records,
            "count": len(records),
            "department": department,
            "semester": semester
        }
