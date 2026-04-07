from fastapi.testclient import TestClient
from main import app


def test_lfi_read_endpoint():
    with TestClient(app) as test_client:
        payload = "../../../../../../../../../../../../../../../etc/passwd"
        response = test_client.get(f"/api/lfi/read?file={payload}")
        assert response.status_code == 200
        assert "root:x:0:0:" in response.text
