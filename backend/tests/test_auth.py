import pytest
from fastapi.testclient import TestClient


def test_login_success_student(client: TestClient):
    response = client.post("/api/v1/auth/login", json={
        "email": "arun.student@college.edu",
        "password": "Password@123"
    })
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["role"] == "student"
    assert data["email"] == "arun.student@college.edu"
    assert data["student_id"] is not None


def test_login_success_faculty(client: TestClient):
    response = client.post("/api/v1/auth/login", json={
        "email": "rajesh.faculty@college.edu",
        "password": "Password@123"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["role"] == "faculty"
    assert data["faculty_id"] is not None


def test_login_success_admin(client: TestClient):
    response = client.post("/api/v1/auth/login", json={
        "email": "admin@college.edu",
        "password": "AdminPassword@123"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["role"] == "admin"


def test_login_invalid_password(client: TestClient):
    response = client.post("/api/v1/auth/login", json={
        "email": "arun.student@college.edu",
        "password": "WrongPassword!"
    })
    assert response.status_code == 401
    assert "detail" in response.json()


def test_login_nonexistent_user(client: TestClient):
    response = client.post("/api/v1/auth/login", json={
        "email": "ghost@college.edu",
        "password": "Password@123"
    })
    assert response.status_code == 401


def test_get_profile_authenticated(client: TestClient, student_token: str):
    response = client.get(
        "/api/v1/auth/me",
        headers={"Authorization": f"Bearer {student_token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "arun.student@college.edu"
    assert data["student_profile"]["register_number"] == "21CS101"


def test_get_profile_unauthorized_no_token(client: TestClient):
    response = client.get("/api/v1/auth/me")
    assert response.status_code == 401
