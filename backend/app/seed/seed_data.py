import logging
from datetime import date, datetime
from sqlalchemy.orm import Session
from app.database import Base, engine, SessionLocal
from app.models.user import User, UserRole
from app.models.student import Student
from app.models.faculty import Faculty
from app.models.subject import Subject
from app.models.mark import Mark
from app.models.attendance import Attendance
from app.models.fee import Fee
from app.models.timetable import Timetable, DayOfWeek
from app.models.faculty_class import FacultyClass
from app.core.security import get_password_hash

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("seed")


def seed_database(db: Session = None):
    """Seed the database with comprehensive, realistic ERP data."""
    close_db_at_end = False
    if db is None:
        Base.metadata.create_all(bind=engine)
        db = SessionLocal()
        close_db_at_end = True

    try:
        # Check if already seeded
        if db.query(User).first():
            logger.info("Database already contains data. Skipping initial seed.")
            return

        logger.info("Starting database seeding...")
        default_pwd_hash = get_password_hash("Password@123")
        admin_pwd_hash = get_password_hash("AdminPassword@123")

        # 1. Create Users
        # Student 1: Arun Kumar
        u_arun = User(
            email="arun.student@college.edu",
            hashed_password=default_pwd_hash,
            full_name="Arun Kumar",
            role=UserRole.STUDENT
        )
        # Student 2: Priya Sharma
        u_priya = User(
            email="priya.student@college.edu",
            hashed_password=default_pwd_hash,
            full_name="Priya Sharma",
            role=UserRole.STUDENT
        )
        # Student 3: Rahul Verma
        u_rahul = User(
            email="rahul.student@college.edu",
            hashed_password=default_pwd_hash,
            full_name="Rahul Verma",
            role=UserRole.STUDENT
        )
        # Faculty 1: Dr. Rajesh Sharma
        u_fac_rajesh = User(
            email="rajesh.faculty@college.edu",
            hashed_password=default_pwd_hash,
            full_name="Dr. Rajesh Sharma",
            role=UserRole.FACULTY
        )
        # Faculty 2: Dr. Anita Nair
        u_fac_anita = User(
            email="anita.faculty@college.edu",
            hashed_password=default_pwd_hash,
            full_name="Dr. Anita Nair",
            role=UserRole.FACULTY
        )
        # Admin: Principal Admin
        u_admin = User(
            email="admin@college.edu",
            hashed_password=admin_pwd_hash,
            full_name="Dean of Academics",
            role=UserRole.ADMIN
        )

        db.add_all([u_arun, u_priya, u_rahul, u_fac_rajesh, u_fac_anita, u_admin])
        db.commit()

        # 2. Create Student & Faculty Profiles
        st_arun = Student(
            user_id=u_arun.id,
            register_number="21CS101",
            department="Computer Science & Engineering",
            semester=5,
            section="A",
            date_of_birth=date(2003, 5, 14),
            contact_number="+91 9876543210",
            address="42 Green Park Avenue, Bangalore",
            academic_year="2025-2026"
        )
        st_priya = Student(
            user_id=u_priya.id,
            register_number="21CS102",
            department="Computer Science & Engineering",
            semester=5,
            section="A",
            date_of_birth=date(2003, 8, 22),
            contact_number="+91 9876543211",
            address="15 Lake View Road, Bangalore",
            academic_year="2025-2026"
        )
        st_rahul = Student(
            user_id=u_rahul.id,
            register_number="21EC101",
            department="Electronics & Communication",
            semester=3,
            section="B",
            date_of_birth=date(2004, 2, 10),
            contact_number="+91 9876543212",
            address="77 Crescent Heights, Bangalore",
            academic_year="2025-2026"
        )
        fac_rajesh = Faculty(
            user_id=u_fac_rajesh.id,
            employee_id="FAC001",
            department="Computer Science & Engineering",
            designation="Associate Professor",
            qualification="Ph.D. in Computer Science",
            contact_number="+91 9876500001"
        )
        fac_anita = Faculty(
            user_id=u_fac_anita.id,
            employee_id="FAC002",
            department="Science & Humanities",
            designation="Professor",
            qualification="Ph.D. in Physics",
            contact_number="+91 9876500002"
        )

        db.add_all([st_arun, st_priya, st_rahul, fac_rajesh, fac_anita])
        db.commit()

        # 3. Create Subjects
        sub_dbms = Subject(code="CS301", name="Database Management Systems", short_name="DBMS", department="Computer Science & Engineering", semester=5, credits=4)
        sub_os = Subject(code="CS302", name="Operating Systems", short_name="OS", department="Computer Science & Engineering", semester=5, credits=4)
        sub_cn = Subject(code="CS401", name="Computer Networks", short_name="Networks", department="Computer Science & Engineering", semester=5, credits=3)
        sub_physics = Subject(code="PH101", name="Engineering Physics", short_name="Physics", department="Computer Science & Engineering", semester=5, credits=3)
        sub_maths = Subject(code="MA301", name="Discrete Mathematics", short_name="Maths", department="Computer Science & Engineering", semester=5, credits=4)
        sub_dsa = Subject(code="CS201", name="Data Structures and Algorithms", short_name="DSA", department="Computer Science & Engineering", semester=3, credits=4)
        sub_python = Subject(code="CS102", name="Python Programming", short_name="Python", department="Electronics & Communication", semester=3, credits=3)

        db.add_all([sub_dbms, sub_os, sub_cn, sub_physics, sub_maths, sub_dsa, sub_python])
        db.commit()

        # 4. Create Marks
        # Arun's Marks (CSE Sem 5)
        marks_data = [
            # Physics
            Mark(student_id=st_arun.id, subject_id=sub_physics.id, exam_type="CIA1", score=88.0, max_marks=100.0, grade="A", remarks="Strong conceptual understanding", exam_date=date(2025, 9, 10)),
            Mark(student_id=st_arun.id, subject_id=sub_physics.id, exam_type="CIA2", score=91.0, max_marks=100.0, grade="A+", remarks="Excellent in numerical problems", exam_date=date(2025, 10, 15)),
            Mark(student_id=st_arun.id, subject_id=sub_physics.id, exam_type="MODEL", score=92.0, max_marks=100.0, grade="A+", remarks="Ready for semester finals", exam_date=date(2025, 11, 20)),
            # DBMS
            Mark(student_id=st_arun.id, subject_id=sub_dbms.id, exam_type="CIA1", score=84.0, max_marks=100.0, grade="A", remarks="Good in SQL queries", exam_date=date(2025, 9, 12)),
            Mark(student_id=st_arun.id, subject_id=sub_dbms.id, exam_type="CIA2", score=89.0, max_marks=100.0, grade="A", remarks="Solid ER modeling", exam_date=date(2025, 10, 18)),
            Mark(student_id=st_arun.id, subject_id=sub_dbms.id, exam_type="MODEL", score=86.0, max_marks=100.0, grade="A", remarks="Good overall performance", exam_date=date(2025, 11, 22)),
            # Operating Systems
            Mark(student_id=st_arun.id, subject_id=sub_os.id, exam_type="CIA1", score=78.0, max_marks=100.0, grade="B+", remarks="Revise synchronization", exam_date=date(2025, 9, 14)),
            Mark(student_id=st_arun.id, subject_id=sub_os.id, exam_type="CIA2", score=82.0, max_marks=100.0, grade="A", remarks="Improved memory management", exam_date=date(2025, 10, 20)),
            Mark(student_id=st_arun.id, subject_id=sub_os.id, exam_type="MODEL", score=80.0, max_marks=100.0, grade="A", remarks="Satisfactory performance", exam_date=date(2025, 11, 24)),
            # Discrete Mathematics
            Mark(student_id=st_arun.id, subject_id=sub_maths.id, exam_type="CIA1", score=92.0, max_marks=100.0, grade="A+", remarks="Outstanding graph theory work", exam_date=date(2025, 9, 16)),
            Mark(student_id=st_arun.id, subject_id=sub_maths.id, exam_type="CIA2", score=86.0, max_marks=100.0, grade="A", remarks="Good work in combinatorics", exam_date=date(2025, 10, 22)),
            # Computer Networks
            Mark(student_id=st_arun.id, subject_id=sub_cn.id, exam_type="CIA1", score=75.0, max_marks=100.0, grade="B", remarks="Need to practice OSI layer protocols", exam_date=date(2025, 9, 18)),
            Mark(student_id=st_arun.id, subject_id=sub_cn.id, exam_type="CIA2", score=81.0, max_marks=100.0, grade="A", remarks="Good improvement in routing protocols", exam_date=date(2025, 10, 24)),

            # Priya's Marks
            Mark(student_id=st_priya.id, subject_id=sub_dbms.id, exam_type="CIA1", score=95.0, max_marks=100.0, grade="O", remarks="Top scorer in class", exam_date=date(2025, 9, 12)),
            Mark(student_id=st_priya.id, subject_id=sub_dbms.id, exam_type="CIA2", score=98.0, max_marks=100.0, grade="O", remarks="Flawless schema normalization", exam_date=date(2025, 10, 18)),
            Mark(student_id=st_priya.id, subject_id=sub_physics.id, exam_type="CIA1", score=94.0, max_marks=100.0, grade="O", remarks="Excellent analytical work", exam_date=date(2025, 9, 10)),
            Mark(student_id=st_priya.id, subject_id=sub_physics.id, exam_type="CIA2", score=96.0, max_marks=100.0, grade="O", remarks="Outstanding test results", exam_date=date(2025, 10, 15)),
        ]
        db.add_all(marks_data)

        # 5. Create Attendance Records
        attendance_data = [
            # Arun
            Attendance(student_id=st_arun.id, subject_id=sub_dbms.id, total_classes=45, attended_classes=42, percentage=93.33),
            Attendance(student_id=st_arun.id, subject_id=sub_os.id, total_classes=44, attended_classes=38, percentage=86.36),
            Attendance(student_id=st_arun.id, subject_id=sub_physics.id, total_classes=42, attended_classes=39, percentage=92.86),
            Attendance(student_id=st_arun.id, subject_id=sub_maths.id, total_classes=40, attended_classes=38, percentage=95.00),
            Attendance(student_id=st_arun.id, subject_id=sub_cn.id, total_classes=40, attended_classes=26, percentage=65.00),  # Warning shortage

            # Priya
            Attendance(student_id=st_priya.id, subject_id=sub_dbms.id, total_classes=45, attended_classes=44, percentage=97.78),
            Attendance(student_id=st_priya.id, subject_id=sub_os.id, total_classes=44, attended_classes=43, percentage=97.73),
            Attendance(student_id=st_priya.id, subject_id=sub_physics.id, total_classes=42, attended_classes=41, percentage=97.62),
            Attendance(student_id=st_priya.id, subject_id=sub_maths.id, total_classes=40, attended_classes=39, percentage=97.50),
            Attendance(student_id=st_priya.id, subject_id=sub_cn.id, total_classes=40, attended_classes=38, percentage=95.00),

            # Rahul
            Attendance(student_id=st_rahul.id, subject_id=sub_python.id, total_classes=36, attended_classes=32, percentage=88.89),
            Attendance(student_id=st_rahul.id, subject_id=sub_dsa.id, total_classes=38, attended_classes=34, percentage=89.47),
        ]
        db.add_all(attendance_data)

        # 6. Create Fee Records
        fees_data = [
            # Arun
            Fee(student_id=st_arun.id, fee_type="Tuition Fee", academic_term="Fall 2025", amount_due=75000.0, amount_paid=75000.0, balance_amount=0.0, due_date=date(2025, 8, 1), status="PAID", payment_date=date(2025, 7, 28), transaction_id="TXN-2025-081192"),
            Fee(student_id=st_arun.id, fee_type="Hostel Fee", academic_term="Fall 2025", amount_due=45000.0, amount_paid=20000.0, balance_amount=25000.0, due_date=date(2025, 10, 31), status="PENDING"),
            Fee(student_id=st_arun.id, fee_type="Examination Fee", academic_term="Fall 2025", amount_due=3500.0, amount_paid=0.0, balance_amount=3500.0, due_date=date(2025, 11, 15), status="PENDING"),

            # Priya
            Fee(student_id=st_priya.id, fee_type="Tuition Fee", academic_term="Fall 2025", amount_due=75000.0, amount_paid=75000.0, balance_amount=0.0, due_date=date(2025, 8, 1), status="PAID", payment_date=date(2025, 7, 25), transaction_id="TXN-2025-081014"),
            Fee(student_id=st_priya.id, fee_type="Transport Fee", academic_term="Fall 2025", amount_due=18000.0, amount_paid=18000.0, balance_amount=0.0, due_date=date(2025, 8, 1), status="PAID", payment_date=date(2025, 7, 25), transaction_id="TXN-2025-081015"),
            Fee(student_id=st_priya.id, fee_type="Examination Fee", academic_term="Fall 2025", amount_due=3500.0, amount_paid=3500.0, balance_amount=0.0, due_date=date(2025, 11, 15), status="PAID", payment_date=date(2025, 10, 1), transaction_id="TXN-2025-091440"),
        ]
        db.add_all(fees_data)

        # 7. Create Faculty Class Assignments
        fac_classes = [
            FacultyClass(faculty_id=fac_rajesh.id, subject_id=sub_dbms.id, department="Computer Science & Engineering", semester=5, section="A", academic_year="2025-2026"),
            FacultyClass(faculty_id=fac_rajesh.id, subject_id=sub_os.id, department="Computer Science & Engineering", semester=5, section="A", academic_year="2025-2026"),
            FacultyClass(faculty_id=fac_anita.id, subject_id=sub_physics.id, department="Computer Science & Engineering", semester=5, section="A", academic_year="2025-2026"),
        ]
        db.add_all(fac_classes)

        # 8. Create Timetable Slots for CSE Sem 5 Section A
        days = [
            (DayOfWeek.MONDAY, [
                (1, "09:00 AM", "10:00 AM", sub_dbms.id, fac_rajesh.id, "LH-101"),
                (2, "10:00 AM", "11:00 AM", sub_os.id, fac_rajesh.id, "LH-101"),
                (3, "11:15 AM", "12:15 PM", sub_physics.id, fac_anita.id, "LH-102"),
                (4, "01:15 PM", "02:15 PM", sub_maths.id, None, "LH-101"),
                (5, "02:15 PM", "03:15 PM", sub_cn.id, None, "Lab-3")
            ]),
            (DayOfWeek.TUESDAY, [
                (1, "09:00 AM", "10:00 AM", sub_maths.id, None, "LH-101"),
                (2, "10:00 AM", "11:00 AM", sub_physics.id, fac_anita.id, "LH-102"),
                (3, "11:15 AM", "12:15 PM", sub_dbms.id, fac_rajesh.id, "LH-101"),
                (4, "01:15 PM", "02:15 PM", sub_os.id, fac_rajesh.id, "LH-101"),
                (5, "02:15 PM", "03:15 PM", sub_cn.id, None, "Lab-3")
            ]),
            (DayOfWeek.WEDNESDAY, [
                (1, "09:00 AM", "10:00 AM", sub_cn.id, None, "LH-101"),
                (2, "10:00 AM", "11:00 AM", sub_dbms.id, fac_rajesh.id, "LH-101"),
                (3, "11:15 AM", "12:15 PM", sub_maths.id, None, "LH-101"),
                (4, "01:15 PM", "03:15 PM", sub_dbms.id, fac_rajesh.id, "DBMS Lab 2")
            ]),
            (DayOfWeek.THURSDAY, [
                (1, "09:00 AM", "10:00 AM", sub_os.id, fac_rajesh.id, "LH-101"),
                (2, "10:00 AM", "11:00 AM", sub_physics.id, fac_anita.id, "LH-102"),
                (3, "11:15 AM", "12:15 PM", sub_cn.id, None, "LH-101"),
                (4, "01:15 PM", "03:15 PM", sub_os.id, fac_rajesh.id, "OS Lab 1")
            ]),
            (DayOfWeek.FRIDAY, [
                (1, "09:00 AM", "10:00 AM", sub_physics.id, fac_anita.id, "LH-102"),
                (2, "10:00 AM", "11:00 AM", sub_maths.id, None, "LH-101"),
                (3, "11:15 AM", "12:15 PM", sub_dbms.id, fac_rajesh.id, "LH-101"),
                (4, "01:15 PM", "02:15 PM", sub_cn.id, None, "LH-101"),
                (5, "02:15 PM", "03:15 PM", sub_os.id, fac_rajesh.id, "LH-101")
            ]),
        ]

        for day_enum, periods in days:
            for p_num, s_time, e_time, sub_id, f_id, room in periods:
                tt = Timetable(
                    department="Computer Science & Engineering",
                    semester=5,
                    section="A",
                    day_of_week=day_enum,
                    period_number=p_num,
                    start_time=s_time,
                    end_time=e_time,
                    subject_id=sub_id,
                    faculty_id=f_id,
                    room_number=room
                )
                db.add(tt)

        db.commit()
        logger.info("Successfully seeded all database tables with comprehensive college ERP records!")

    except Exception as e:
        logger.error(f"Error seeding database: {e}")
        db.rollback()
        raise
    finally:
        if close_db_at_end:
            db.close()


if __name__ == "__main__":
    seed_database()
