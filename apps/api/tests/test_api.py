import os
os.environ["DATABASE_URL"] = "sqlite:///./test_product_hunter.db"
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["database"] == "healthy"


def test_research_job() -> None:
    created = client.post("/api/research", json={"query": "JOSAM 30000-5A-Z"})
    assert created.status_code == 202
    job_id = created.json()["id"]
    fetched = client.get(f"/api/research/{job_id}")
    assert fetched.status_code == 200
