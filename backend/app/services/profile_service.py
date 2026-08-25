from typing import Optional, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.user import User, UserRole
from app.models.student import Student
from app.models.faculty import Faculty
from app.core.rbac import AuthenticatedUser
from app.core.exceptions import UnauthorizedAccessException, ResourceNotFoundException


class ProfileService:
    @staticmethod
    def get_profile(
        db: Session,
        current_user: AuthenticatedUser,
        target_register_number: Optional[str] = None,
        target_employee_id: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Secure retrieval of user profile information based on role and parameters.
        """
        if current_user.role == UserRole.STUDENT:
            if target_register_number:
                student_rec = current_user.student_record
                if student_rec and student_rec.register_number.lower() != target_register_number.lower().strip():
                    raise UnauthorizedAccessException("You are not authorized to view another student's profile.")
            
            st = current_user.student_record or db.query(Student).filter(Student.user_id == current_user.user_id).first()
            if not st:
                raise ResourceNotFoundException("Student profile not found.")
            
            return {
                "role": "student",
                "full_name": current_user.full_name,
                "email": current_user.email,
                "register_number": st.register_number,
                "department": st.department,
                "semester": st.semester,
                "section": st.section,
                "academic_year": st.academic_year,
                "contact_number": st.contact_number,
                "address": st.address,
                "date_of_birth": str(st.date_of_birth) if st.date_of_birth else None
            }

        elif current_user.role == UserRole.FACULTY:
            if target_register_number:
                # Faculty viewing student profile
                st = db.query(Student).filter(
                    func.lower(Student.register_number) == target_register_number.lower().strip()
                ).first()
                if not st:
                    raise ResourceNotFoundException(f"Student '{target_register_number}' not found.")
                st_user = db.query(User).filter(User.id == st.user_id).first()
                return {
                    "role": "student",
                    "full_name": st_user.full_name if st_user else "Student",
                    "email": st_user.email if st_user else "",
                    "register_number": st.register_number,
                    "department": st.department,
                    "semester": st.semester,
                    "section": st.section,
                    "academic_year": st.academic_year,
                    "contact_number": st.contact_number
                }
            
            # Faculty viewing own profile
            fac = current_user.faculty_record or db.query(Faculty).filter(Faculty.user_id == current_user.user_id).first()
            if not fac:
                raise ResourceNotFoundException("Faculty profile not found.")
            
            return {
                "role": "faculty",
                "full_name": current_user.full_name,
                "email": current_user.email,
                "employee_id": fac.employee_id,
                "department": fac.department,
                "designation": fac.designation,
                "qualification": fac.qualification,
                "contact_number": fac.contact_number
            }

        elif current_user.role == UserRole.ADMIN:
            if target_register_number:
                st = db.query(Student).filter(
                    func.lower(Student.register_number) == target_register_number.lower().strip()
                ).first()
                if not st:
                    raise ResourceNotFoundException(f"Student '{target_register_number}' not found.")
                st_user = db.query(User).filter(User.id == st.user_id).first()
                return {
                    "role": "student",
                    "full_name": st_user.full_name if st_user else "Student",
                    "email": st_user.email if st_user else "",
                    "register_number": st.register_number,
                    "department": st.department,
                    "semester": st.semester,
                    "section": st.section,
                    "academic_year": st.academic_year,
                    "contact_number": st.contact_number,
                    "address": st.address,
                    "date_of_birth": str(st.date_of_birth) if st.date_of_birth else None
                }
            elif target_employee_id:
                fac = db.query(Faculty).filter(
                    func.lower(Faculty.employee_id) == target_employee_id.lower().strip()
                ).first()
                if not fac:
                    raise ResourceNotFoundException(f"Faculty with ID '{target_employee_id}' not found.")
                fac_user = db.query(User).filter(User.id == fac.user_id).first()
                return {
                    "role": "faculty",
                    "full_name": fac_user.full_name if fac_user else "Faculty",
                    "email": fac_user.email if fac_user else "",
                    "employee_id": fac.employee_id,
                    "department": fac.department,
                    "designation": fac.designation,
                    "qualification": fac.qualification,
                    "contact_number": fac.contact_number
                }
            
            # Admin own profile
            return {
                "role": "admin",
                "full_name": current_user.full_name,
                "email": current_user.email,
                "user_id": current_user.user_id
            }

        raise UnauthorizedAccessException("Unable to resolve user profile.")
