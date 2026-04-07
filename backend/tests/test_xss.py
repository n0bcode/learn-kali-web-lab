from fastapi.testclient import TestClient
from main import app


def test_xss_guestbook_add_and_retrieve():
    with TestClient(app) as test_client:
        payload = "<script>alert(1)</script>"

        # Add entry
        add_response = test_client.post(
            "/api/xss/guestbook", data={"name": "Attacker", "message": payload}
        )
        assert add_response.status_code == 200
        assert add_response.json()["success"] is True

        # Retrieve entries
        get_response = test_client.get("/api/xss/guestbook")
        assert get_response.status_code == 200
        data = get_response.json()
        assert data["success"] is True
        entries = data["entries"]

        # Check if the exact payload is returned unescaped
        assert any(entry["message"] == payload for entry in entries)
