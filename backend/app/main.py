import os
from fastapi import FastAPI
from .routers import health

app = FastAPI(
    title="Monitoring System API",
    docs_url=None if os.getenv("ENV") == "production" else "/docs",
    redoc_url=None if os.getenv("ENV") == "production" else "/redoc",
)

app.include_router(health.router, prefix="/api")

@app.get("/api/monitors")
def list_monitors():
    return {"monitors": [], "count": 0}