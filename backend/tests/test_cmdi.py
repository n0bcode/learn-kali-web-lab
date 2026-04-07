from fastapi.testclient import TestClient
from main import app


def test_cmdi_ping_endpoint():
    with TestClient(app) as test_client:
        payload = '127.0.0.1; echo "VULNERABLE_CMDI"'
        response = test_client.get(f"/api/cmdi/ping?host={payload}")
        assert response.status_code == 200
        data = response.json()
        assert data["success"] is True
        assert "VULNERABLE_CMDI" in data["output"]
