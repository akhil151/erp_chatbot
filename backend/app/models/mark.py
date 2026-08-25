from datetime import date
from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from app.database import Base


class Mark(Base):
    __tablename__ = "marks"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id", ondelete="CASCADE"), nullable=False, index=True)
    subject_id = Column(Integer, ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False, index=True)
    exam_type = Column(String(50), nullable=False, index=True)  # CIA1, CIA2, CIA3, MODEL, SEMESTER
    score = Column(Float, nullable=False)
    max_marks = Column(Float, nullable=False, default=100.0)
    grade = Column(String(5), nullable=True)
    remarks = Column(String(255), nullable=True)
    exam_date = Column(Date, nullable=True)

    # Constraints
    __table_args__ = (
        UniqueConstraint("student_id", "subject_id", "exam_type", name="uq_student_subject_exam"),
    )

    # Relationships
    student = relationship("Student", back_populates="marks")
    subject = relationship("Subject", back_populates="marks")
