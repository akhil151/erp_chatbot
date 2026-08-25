from typing import Optional, Dict, Any, List
from datetime import datetime
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.timetable import Timetable, DayOfWeek
from app.models.student import Student
from app.models.faculty import Faculty
from app.models.subject import Subject
from app.models.user import User
from app.core.rbac import AuthenticatedUser, UserRole
from app.core.exceptions import ResourceNotFoundException


class TimetableService:
    @staticmethod
    def get_timetable(
        db: Session,
        current_user: AuthenticatedUser,
        day_of_week: Optional[str] = None,
        department: Optional[str] = None,
        semester: Optional[int] = None,
        section: Optional[str] = None,
        period_number: Optional[int] = None
    ) -> Dict[str, Any]:
        """
        Secure deterministic retrieval of weekly and daily schedule.
        """
        query = db.query(Timetable, Subject, Faculty).join(
            Subject, Timetable.subject_id == Subject.id
        ).outerjoin(
            Faculty, Timetable.faculty_id == Faculty.id
        )

        # Scoping based on Role
        if current_user.role == UserRole.STUDENT:
            if not current_user.student_record:
                raise ResourceNotFoundException("Student profile not found.")
            st = current_user.student_record
            query = query.filter(
                Timetable.department == st.department,
                Timetable.semester == st.semester,
                Timetable.section == st.section
            )
            dept_info = f"{st.department} Sem {st.semester}-{st.section}"

        elif current_user.role == UserRole.FACULTY:
            if not current_user.faculty_id:
                raise ResourceNotFoundException("Faculty profile not found.")
            # Faculty sees slots where they are the instructor
            query = query.filter(Timetable.faculty_id == current_user.faculty_id)
            dept_info = f"Faculty Schedule: {current_user.full_name}"

        elif current_user.role == UserRole.ADMIN:
            if department:
                query = query.filter(Timetable.department.ilike(f"%{department}%"))
            if semester:
                query = query.filter(Timetable.semester == semester)
            if section:
                query = query.filter(func.lower(Timetable.section) == section.lower().strip())
            dept_info = f"{department or 'All'} {semester or ''} {section or ''}".strip()

        # Day filtering
        if day_of_week:
            # Normalize day (e.g., "mon" -> "Monday")
            day_clean = day_of_week.capitalize().strip()
            query = query.filter(func.lower(Timetable.day_of_week) == day_clean.lower())

        if period_number:
            query = query.filter(Timetable.period_number == period_number)

        # Order by day and period number
        timetable_slots = query.order_by(Timetable.day_of_week, Timetable.period_number).all()

        records = []
        for slot, sub, fac in timetable_slots:
            faculty_user_name = None
            if fac and fac.user_id:
                u = db.query(User).filter(User.id == fac.user_id).first()
                if u:
                    faculty_user_name = u.full_name

            records.append({
                "id": slot.id,
                "department": slot.department,
                "semester": slot.semester,
                "section": slot.section,
                "day_of_week": slot.day_of_week.value if hasattr(slot.day_of_week, "value") else str(slot.day_of_week),
                "period_number": slot.period_number,
                "start_time": slot.start_time,
                "end_time": slot.end_time,
                "subject_code": sub.code,
                "subject_name": sub.name,
                "faculty_name": faculty_user_name or "TBA",
                "room_number": slot.room_number
            })

        return {
            "records": records,
            "count": len(records),
            "department_info": dept_info,
            "filter_day": day_of_week,
            "is_empty": len(records) == 0
        }
