from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from app.database import Base


class Subject(Base):
    __tablename__ = "subjects"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(20), unique=True, index=True, nullable=False)
    name = Column(String(150), nullable=False, index=True)
    short_name = Column(String(50), nullable=True, index=True)  # e.g., "DBMS", "OS", "Physics"
    department = Column(String(100), nullable=False, index=True)
    semester = Column(Integer, nullable=False, index=True)
    credits = Column(Integer, nullable=False, default=3)

    # Relationships
    marks = relationship("Mark", back_populates="subject")
    attendance = relationship("Attendance", back_populates="subject")
    timetable_slots = relationship("Timetable", back_populates="subject")
    faculty_classes = relationship("FacultyClass", back_populates="subject")
