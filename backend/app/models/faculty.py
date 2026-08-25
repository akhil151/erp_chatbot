from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base


class Faculty(Base):
    __tablename__ = "faculty"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    employee_id = Column(String(50), unique=True, index=True, nullable=False)
    department = Column(String(100), nullable=False, index=True)
    designation = Column(String(100), nullable=False, default="Assistant Professor")
    contact_number = Column(String(20), nullable=True)
    qualification = Column(String(100), nullable=True)

    # Relationships
    user = relationship("User", back_populates="faculty_profile")
    faculty_classes = relationship("FacultyClass", back_populates="faculty", cascade="all, delete-orphan")
    timetable_slots = relationship("Timetable", back_populates="faculty")
