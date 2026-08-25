from sqlalchemy import Column, Integer, String, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from app.database import Base


class FacultyClass(Base):
    __tablename__ = "faculty_classes"

    id = Column(Integer, primary_key=True, index=True)
    faculty_id = Column(Integer, ForeignKey("faculty.id", ondelete="CASCADE"), nullable=False, index=True)
    subject_id = Column(Integer, ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False, index=True)
    department = Column(String(100), nullable=False, index=True)
    semester = Column(Integer, nullable=False, index=True)
    section = Column(String(10), nullable=False, default="A", index=True)
    academic_year = Column(String(20), nullable=False, default="2025-2026")

    # Constraints
    __table_args__ = (
        UniqueConstraint("faculty_id", "subject_id", "section", "academic_year", name="uq_faculty_subject_section"),
    )

    # Relationships
    faculty = relationship("Faculty", back_populates="faculty_classes")
    subject = relationship("Subject", back_populates="faculty_classes")
