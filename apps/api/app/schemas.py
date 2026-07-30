from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


class HealthResponse(BaseModel):
    status: str
    environment: str
    database: str


class DashboardResponse(BaseModel):
    products: int
    research_jobs: int
    completed_jobs: int
    evidence_sources: int


class ProductRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    manufacturer: str
    model: str
    name: str
    category: str
    status: str
    created_at: datetime


class EvidenceRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    title: str
    url: str
    source_type: str
    score: float
    summary: str


class ResearchCreate(BaseModel):
    query: str = Field(min_length=2, max_length=500)


class ResearchJobRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    query: str
    status: str
    progress: float
    message: str
    created_at: datetime
    completed_at: datetime | None
    evidence: list[EvidenceRead] = []
