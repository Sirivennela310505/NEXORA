from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api import (
    ai_navigator,
    assessments,
    auth,
    catalog,
    dashboard,
    onboarding,
    opportunities,
    profile,
    resume,
    roadmap,
    simulator,
    tasks,
)
from app.core.config import get_settings
from app.database.database import Base, SessionLocal, engine
from app.services.seed_data import seed_database

settings = get_settings()


@asynccontextmanager
async def lifespan(_app: FastAPI):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title=settings.APP_NAME,
    version="2.0.0",
    lifespan=lifespan,
    docs_url="/api/docs" if settings.APP_ENV != "production" else None,
    redoc_url=None,
)

# Security Headers Middleware
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
    response.headers["Cache-Control"] = "no-store" if request.url.path.startswith("/api/auth") else "private, max-age=0"
    return response


# Strict CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.get_cors_origins(),
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "Accept"],
)

# Register API routers
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(onboarding.router, prefix="/api/onboarding", tags=["onboarding"])
app.include_router(roadmap.router, prefix="/api/roadmap", tags=["roadmap"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["dashboard"])
app.include_router(profile.router, prefix="/api/profile", tags=["profile"])
app.include_router(assessments.router, prefix="/api/assessments", tags=["assessments"])
app.include_router(opportunities.router, prefix="/api/opportunities", tags=["opportunities"])
app.include_router(resume.router, prefix="/api/resume", tags=["resume"])
app.include_router(catalog.router, prefix="/api/catalog", tags=["catalog"])
app.include_router(tasks.router, prefix="/api/workspace", tags=["workspace"])
app.include_router(simulator.router, prefix="/api/simulator", tags=["simulator"])
app.include_router(ai_navigator.router, prefix="/api/ai-navigator", tags=["ai-navigator"])


@app.get("/")
async def root():
    return {"message": "NEXORA Student Management Platform API v2.0 is running"}


@app.get("/api/health")
async def health():
    import os
    db_url = settings.DATABASE_URL or ""
    is_postgres = db_url.startswith("postgresql") or db_url.startswith("postgres")
    is_serverless = bool(os.getenv("VERCEL") or os.getenv("AWS_LAMBDA_FUNCTION_NAME"))
    return JSONResponse({
        "status": "ok",
        "service": "nexora-api",
        "version": "2.0.0",
        "database": "postgresql" if is_postgres else ("sqlite-ephemeral" if is_serverless else "sqlite-local"),
        "persistent": bool(is_postgres or not is_serverless),
        "jwt_secret_configured": bool(os.getenv("JWT_SECRET_KEY", "").strip()),
    })
