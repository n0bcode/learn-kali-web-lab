from fastapi.testclient import TestClient
from unittest.mock import patch
from main import app


def test_ssrf_fetch_endpoint():
    with TestClient(app) as test_client:
        payload = "http://localhost:8000/docs"

        # Intercept the requests.get call to ensure it fetches the internal URL unconditionally
        with patch("routers.ssrf.requests.get") as mock_get:
            mock_get.return_value.text = "Mocked Docs Content"
            mock_get.return_value.status_code = 200

            response = test_client.get(f"/api/ssrf/fetch?url={payload}")

            assert response.status_code == 200
            # Prove SSRF: The application fetches the requested URL directly
            mock_get.assert_called_once_with(payload, timeout=5)

            data = response.json()
            assert data["content"] == "Mocked Docs Content"
            assert data["status_code"] == 200
