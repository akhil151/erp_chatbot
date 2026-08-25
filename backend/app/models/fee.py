from datetime import date
from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base


class Fee(Base):
    __tablename__ = "fees"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id", ondelete="CASCADE"), nullable=False, index=True)
    fee_type = Column(String(100), nullable=False, index=True)  # Tuition, Hostel, Transport, Exam, Library
    academic_term = Column(String(50), nullable=False, default="Fall 2025")
    amount_due = Column(Float, nullable=False)
    amount_paid = Column(Float, nullable=False, default=0.0)
    balance_amount = Column(Float, nullable=False)
    due_date = Column(Date, nullable=False)
    status = Column(String(30), nullable=False, default="PENDING", index=True)  # PAID, PENDING, OVERDUE, PARTIAL
    payment_date = Column(Date, nullable=True)
    transaction_id = Column(String(100), nullable=True)

    # Relationships
    student = relationship("Student", back_populates="fees")
