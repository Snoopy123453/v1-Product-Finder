# Product Hunter Enterprise

Commercial foundation for Product Hunter using:

- React + TypeScript + Vite
- FastAPI + Pydantic
- PostgreSQL-ready SQLAlchemy models
- Background research job abstraction
- Docker and Railway-ready service definitions

## Repository layout

```text
apps/
  api/       FastAPI backend
  web/       Vite React frontend
infra/       deployment notes and compose files
```

## Local development

### Backend

```bash
cd apps/api
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd apps/web
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Docker

```bash
docker compose up --build
```

## Railway deployment

Create three services from this repository:

1. PostgreSQL database
2. API service using `apps/api/Dockerfile`
3. Web service using `apps/web/Dockerfile`

Set the API environment variables from `apps/api/.env.example` and set the web variable `VITE_API_URL` to the public API URL.

## Current implemented workflows

- API and database health checks
- Dashboard summary
- Product listing
- Research job creation and polling
- Provider-independent research service stub
- Professional React application shell
- Research workspace
- Product workspace

The research service currently returns deterministic demonstration evidence when no external provider is configured. Replace the provider stub incrementally with direct manufacturer, document, distributor, and hosted search connectors.
