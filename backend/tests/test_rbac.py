import pytest
from fastapi.testclient import TestClient


def test_student_can_access_own_marks(client: TestClient, student_token: str):
    response = client.get(
        "/api/v1/erp/marks",
        headers={"Authorization": f"Bearer {student_token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["count"] > 0
    # Ensure all returned records belong to Arun (student_id = 1)
    for r in data["records"]:
        assert r["student_register_number"] == "21CS101"


def test_student_cannot_access_other_student_marks_via_erp_api(client: TestClient, student_token: str):
    # Arun querying Priya's register number (21CS102)
    response = client.get(
        "/api/v1/erp/marks?register_number=21CS102",
        headers={"Authorization": f"Bearer {student_token}"}
    )
    assert response.status_code == 403
    assert "not authorized" in response.json()["detail"].lower()


def test_student_cannot_access_other_student_marks_via_chatbot(client: TestClient, student_token: str):
    # Arun asking chatbot for Priya's marks
    response = client.post(
        "/api/v1/chat/message",
        json={"message": "Show marks for 21CS102"},
        headers={"Authorization": f"Bearer {student_token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["authorized"] is False
    assert "Unauthorized Access" in data["response"] or "not authorized" in data["response"].lower()


def test_student_cannot_access_faculty_endpoints(client: TestClient, student_token: str):
    response = client.get(
        "/api/v1/erp/faculty-classes",
        headers={"Authorization": f"Bearer {student_token}"}
    )
    assert response.status_code == 403


def test_student_cannot_access_admin_audit_logs(client: TestClient, student_token: str):
    response = client.get(
        "/api/v1/admin/audit-logs",
        headers={"Authorization": f"Bearer {student_token}"}
    )
    assert response.status_code == 403


def test_faculty_can_access_assigned_classes(client: TestClient, faculty_token: str):
    response = client.get(
        "/api/v1/erp/faculty-classes",
        headers={"Authorization": f"Bearer {faculty_token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["count"] > 0
    codes = [c["subject_code"] for c in data["records"]]
    assert "CS301" in codes or "CS302" in codes


def test_faculty_cannot_access_fees(client: TestClient, faculty_token: str):
    # Fees are restricted from faculty
    response = client.get(
        "/api/v1/erp/fees",
        headers={"Authorization": f"Bearer {faculty_token}"}
    )
    assert response.status_code == 403
    assert "not have permission" in response.json()["detail"].lower()


def test_admin_can_access_audit_logs_and_stats(client: TestClient, admin_token: str):
    response = client.get(
        "/api/v1/admin/stats",
        headers={"Authorization": f"Bearer {admin_token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["total_users"] >= 6
    assert data["total_students"] >= 3
