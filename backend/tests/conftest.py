import os
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db
from app.main import app
from app.seed.seed_data import seed_database
from app.core.security import create_access_token
from app.models import User, Student, Faculty

# In-memory SQLite for high-speed automated unit and integration tests
SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


@pytest.fixture(scope="session", autouse=True)
def setup_test_db():
    """Create test tables and seed with data once for test session."""
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()
    yield
    Base.metadata.drop_all(bind=engine)


@pytest.fixture
def db():
    """Yield a database session for each test function with automatic rollback/isolation."""
    connection = engine.connect()
    transaction = connection.begin()
    session = TestingSessionLocal(bind=connection)
    
    yield session
    
    session.close()
    transaction.rollback()
    connection.close()


@pytest.fixture
def client(db):
    """FastAPI TestClient with overridden get_db dependency."""
    def override_get_db():
        try:
            yield db
        finally:
            pass
            
    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


@pytest.fixture
def student_token(db):
    """JWT Token for Student: Arun Kumar (21CS101)."""
    user = db.query(User).filter(User.email == "arun.student@college.edu").first()
    student = db.query(Student).filter(Student.user_id == user.id).first()
    return create_access_token(
        subject=user.id,
        role=user.role.value,
        email=user.email,
        full_name=user.full_name,
        student_id=student.id
    )


@pytest.fixture
def student2_token(db):
    """JWT Token for Student 2: Priya Sharma (21CS102)."""
    user = db.query(User).filter(User.email == "priya.student@college.edu").first()
    student = db.query(Student).filter(Student.user_id == user.id).first()
    return create_access_token(
        subject=user.id,
        role=user.role.value,
        email=user.email,
        full_name=user.full_name,
        student_id=student.id
    )


@pytest.fixture
def faculty_token(db):
    """JWT Token for Faculty: Dr. Rajesh Sharma (FAC001)."""
    user = db.query(User).filter(User.email == "rajesh.faculty@college.edu").first()
    faculty = db.query(Faculty).filter(Faculty.user_id == user.id).first()
    return create_access_token(
        subject=user.id,
        role=user.role.value,
        email=user.email,
        full_name=user.full_name,
        faculty_id=faculty.id
    )


@pytest.fixture
def admin_token(db):
    """JWT Token for Admin."""
    user = db.query(User).filter(User.email == "admin@college.edu").first()
    return create_access_token(
        subject=user.id,
        role=user.role.value,
        email=user.email,
        full_name=user.full_name
    )
