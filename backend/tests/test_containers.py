from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_get_available_targets():
    response = client.get("/api/containers/targets")
    assert response.status_code == 200
    data = response.json()
    assert "success" in data
    assert data["success"] is True
    assert "targets" in data
    assert "dvwa" in data["targets"]
    assert "juice-shop" in data["targets"]


def test_get_active_containers():
    response = client.get("/api/containers/active")
    assert response.status_code == 200
    data = response.json()
    assert "success" in data
    assert data["success"] is True
    assert "containers" in data
    assert isinstance(data["containers"], list)
