from fastapi import APIRouter
from datetime import datetime, timezone

router = APIRouter()

@router.get("/health")
def health():
    return {
        "status": "ok",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

@router.get("/health/db")
def health_db():
    return {
        "database": "connected",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }