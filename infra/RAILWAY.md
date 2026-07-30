# Railway deployment

## 1. Create the repository

Create `product-hunter-enterprise` on GitHub and upload this repository.

## 2. Add PostgreSQL

Create a Railway project, add PostgreSQL, and copy its `DATABASE_URL` into the API service variables. If Railway supplies a URL beginning with `postgresql://`, change it to `postgresql+psycopg://` for SQLAlchemy.

## 3. API service

Create a service from GitHub.

- Root directory: `apps/api`
- Dockerfile: `Dockerfile`
- Health endpoint: `/health`

Variables:

```text
APP_ENV=production
DATABASE_URL=<Railway PostgreSQL URL>
CORS_ORIGINS=https://<your-web-domain>
OPENAI_API_KEY=<optional initially>
```

## 4. Web service

Create another service from the same repository.

- Root directory: `apps/web`
- Dockerfile: `Dockerfile`
- Build argument: `VITE_API_URL=https://<your-api-domain>`

The Vite API URL is compiled into the frontend during build, so redeploy after changing it.

## 5. Verify

Open:

```text
https://<api-domain>/health
https://<api-domain>/docs
https://<web-domain>/
```
