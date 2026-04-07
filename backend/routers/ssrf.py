from fastapi import APIRouter, HTTPException, Query
import requests

router = APIRouter()


@router.get("/fetch")
def fetch_url(
    url: str = Query(..., description="URL to fetch"),
):
    """
    VULNERABLE ENDPOINT: Server-Side Request Forgery (SSRF)
    This endpoint takes a URL from the user and fetches it from the server side
    without any validation or sanitization.
    """
    if not url:
        raise HTTPException(status_code=400, detail="URL is required")

    try:
        # VULNERABLE: No validation of the URL
        # (e.g., checking if it's an internal IP or localhost)
        # Allows fetching internal services, cloud metadata.
        response = requests.get(url, timeout=5)
        return {"content": response.text, "status_code": response.status_code}
    except requests.exceptions.RequestException as e:
        # In a real app, returning the exact error might also
        # leak information (e.g., port closed vs timeout)
        return {"error": str(e)}
