from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import get_settings
from .database import Base, engine
from .routers import dashboard, health, products, research

settings = get_settings()
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Product Hunter Enterprise API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(health.router)
app.include_router(dashboard.router)
app.include_router(products.router)
app.include_router(research.router)


@app.get("/")
def root() -> dict[str, str]:
    return {"name": "Product Hunter Enterprise API", "docs": "/docs", "health": "/health"}
