from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Evidence, Product, ResearchJob
from ..schemas import DashboardResponse

router = APIRouter(prefix="/api", tags=["dashboard"])


@router.get("/dashboard", response_model=DashboardResponse)
def dashboard(db: Session = Depends(get_db)) -> DashboardResponse:
    products = db.scalar(select(func.count(Product.id))) or 0
    jobs = db.scalar(select(func.count(ResearchJob.id))) or 0
    completed = db.scalar(select(func.count(ResearchJob.id)).where(ResearchJob.status == "completed")) or 0
    evidence = db.scalar(select(func.count(Evidence.id))) or 0
    return DashboardResponse(products=products, research_jobs=jobs, completed_jobs=completed, evidence_sources=evidence)
