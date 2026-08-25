import enum
from sqlalchemy import Column, Integer, String, Time, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.database import Base


class DayOfWeek(str, enum.Enum):
    MONDAY = "Monday"
    TUESDAY = "Tuesday"
    WEDNESDAY = "Wednesday"
    THURSDAY = "Thursday"
    FRIDAY = "Friday"
    SATURDAY = "Saturday"


class Timetable(Base):
    __tablename__ = "timetable"

    id = Column(Integer, primary_key=True, index=True)
    department = Column(String(100), nullable=False, index=True)
    semester = Column(Integer, nullable=False, index=True)
    section = Column(String(10), nullable=False, default="A", index=True)
    day_of_week = Column(Enum(DayOfWeek), nullable=False, index=True)
    period_number = Column(Integer, nullable=False)  # Period 1, 2, 3...
    start_time = Column(String(10), nullable=False)  # "09:00 AM"
    end_time = Column(String(10), nullable=False)    # "10:00 AM"
    subject_id = Column(Integer, ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False)
    faculty_id = Column(Integer, ForeignKey("faculty.id", ondelete="SET NULL"), nullable=True)
    room_number = Column(String(50), nullable=False, default="LH-101")

    # Relationships
    subject = relationship("Subject", back_populates="timetable_slots")
    faculty = relationship("Faculty", back_populates="timetable_slots")
