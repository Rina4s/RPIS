import os
import requests

BASE_URL = os.getenv("API_URL", "http://localhost:8000")

def test_health_returns_200():
    resp = requests.get(f"{BASE_URL}/api/health", timeout=5)
    assert resp.status_code == 200
    assert resp.json()["status"] == "ok"

def test_health_db_connected():
    resp = requests.get(f"{BASE_URL}/api/health/db", timeout=5)
    assert resp.status_code == 200
    assert resp.json()["database"] == "connected"

def test_monitors_endpoint_available():
    resp = requests.get(f"{BASE_URL}/api/monitors", timeout=5)
    assert resp.status_code == 200
    assert "monitors" in resp.json()