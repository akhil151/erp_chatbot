from typing import Optional, Dict, Any
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.fee import Fee
from app.models.student import Student
from app.core.rbac import AuthenticatedUser, UserRole
from app.core.exceptions import UnauthorizedAccessException, ResourceNotFoundException


class FeesService:
    @staticmethod
    def get_fees(
        db: Session,
        current_user: AuthenticatedUser,
        fee_type: Optional[str] = None,
        status: Optional[str] = None,
        target_register_number: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Secure deterministic retrieval of student fee records with financial summary calculation.
        """
        effective_student_id = None
        target_student = None

        if current_user.role == UserRole.STUDENT:
            if not current_user.student_id:
                raise ResourceNotFoundException("Student profile record not found for this user account.")
            
            if target_register_number:
                student_rec = db.query(Student).filter(Student.id == current_user.student_id).first()
                if student_rec and student_rec.register_number.lower() != target_register_number.lower().strip():
                    raise UnauthorizedAccessException("You are not authorized to view fee details for other students.")
            
            effective_student_id = current_user.student_id
            target_student = current_user.student_record

        elif current_user.role == UserRole.FACULTY:
            # Faculty cannot view individual student financial records
            raise UnauthorizedAccessException("Faculty accounts do not have permission to view student fee records.")

        elif current_user.role == UserRole.ADMIN:
            if target_register_number:
                target_student = db.query(Student).filter(
                    func.lower(Student.register_number) == target_register_number.lower().strip()
                ).first()
                if not target_student:
                    raise ResourceNotFoundException(f"Student with register number '{target_register_number}' not found.")
                effective_student_id = target_student.id

        # Query fee records
        query = db.query(Fee, Student).join(Student, Fee.student_id == Student.id)

        if effective_student_id:
            query = query.filter(Fee.student_id == effective_student_id)

        if fee_type:
            query = query.filter(func.lower(Fee.fee_type).ilike(f"%{fee_type.lower().strip()}%"))

        if status:
            query = query.filter(func.lower(Fee.status) == status.lower().strip())

        fee_list = query.all()

        records = []
        total_due = 0.0
        total_paid = 0.0
        total_balance = 0.0

        for fee, st in fee_list:
            total_due += fee.amount_due
            total_paid += fee.amount_paid
            total_balance += fee.balance_amount
            records.append({
                "id": fee.id,
                "student_id": fee.student_id,
                "student_register_number": st.register_number,
                "student_name": st.user.full_name if st.user else "Student",
                "fee_type": fee.fee_type,
                "academic_term": fee.academic_term,
                "amount_due": fee.amount_due,
                "amount_paid": fee.amount_paid,
                "balance_amount": fee.balance_amount,
                "due_date": str(fee.due_date),
                "status": fee.status,
                "payment_date": str(fee.payment_date) if fee.payment_date else None,
                "transaction_id": fee.transaction_id
            })

        return {
            "records": records,
            "count": len(records),
            "total_due": round(total_due, 2),
            "total_paid": round(total_paid, 2),
            "total_balance": round(total_balance, 2),
            "has_pending_dues": total_balance > 0,
            "filter_fee_type": fee_type,
            "filter_status": status,
            "student_name": current_user.full_name if current_user.role == UserRole.STUDENT else (target_student.user.full_name if target_student and target_student.user else None)
        }
