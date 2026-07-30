from fastapi import APIRouter
from sqlalchemy import text
from sqlalchemy.orm import Session
from fastapi import Depends
from ..config import get_settings
from ..database import get_db
from ..schemas import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse)
def health(db: Session = Depends(get_db)) -> HealthResponse:
    database = "healthy"
    try:
        db.execute(text("SELECT 1"))
    except Exception:
        database = "unavailable"
    settings = get_settings()
    return HealthResponse(status="ok" if database == "healthy" else "degraded", environment=settings.app_env, database=database)
