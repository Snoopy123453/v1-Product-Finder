from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload
from ..database import SessionLocal, get_db
from ..models import ResearchJob
from ..schemas import ResearchCreate, ResearchJobRead
from ..services.research import ResearchService

router = APIRouter(prefix="/api/research", tags=["research"])
service = ResearchService()


def run_job(job_id: int) -> None:
    with SessionLocal() as db:
        service.run(db, job_id)


@router.post("", response_model=ResearchJobRead, status_code=202)
def create_research(payload: ResearchCreate, background: BackgroundTasks, db: Session = Depends(get_db)) -> ResearchJob:
    job = ResearchJob(query=payload.query.strip())
    db.add(job)
    db.commit()
    db.refresh(job)
    background.add_task(run_job, job.id)
    return job


@router.get("/{job_id}", response_model=ResearchJobRead)
def get_research(job_id: int, db: Session = Depends(get_db)) -> ResearchJob:
    job = db.scalar(select(ResearchJob).options(selectinload(ResearchJob.evidence)).where(ResearchJob.id == job_id))
    if not job:
        raise HTTPException(status_code=404, detail="Research job not found")
    return job
