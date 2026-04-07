from fastapi.testclient import TestClient
from main import app


def test_sqli_login_endpoint():
    with TestClient(app) as test_client:
        response = test_client.post(
            "/api/sqli/login", data={"username": "admin", "password": "password"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "success" in data


def test_sqli_search_endpoint():
    with TestClient(app) as test_client:
        response = test_client.get("/api/sqli/search?q=admin")
        assert response.status_code == 200
        data = response.json()
        assert "success" in data
        assert "results" in data
