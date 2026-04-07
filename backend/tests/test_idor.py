from fastapi.testclient import TestClient
from main import app


def test_idor_profile_endpoint():
    with TestClient(app) as test_client:
        # Step 1: Prove IDOR - Access admin user (id=1) without authorization
        # As per the requirements, we act as an unprivileged user (or an unauthenticated user,
        # since this route lacks any access control checks)
        admin_user_id = 1

        response = test_client.get(f"/api/idor/profile/{admin_user_id}")

        # Assert the endpoint exists and returns 200 OK
        assert response.status_code == 200
        data = response.json()

        # Verify that we can access the admin's profile data
        assert data["id"] == admin_user_id
        assert data["username"] == "admin"
        assert data["role"] == "system_admin"
