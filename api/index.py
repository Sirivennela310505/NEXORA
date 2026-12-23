"""Vercel Python Serverless entrypoint exposing the NEXORA FastAPI app."""

import sys
from pathlib import Path

BACKEND_DIR = str(Path(__file__).resolve().parent.parent / "backend")
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

from app.database.database import Base, SessionLocal, engine  # noqa: E402
from app.main import app  # noqa: E402
from app.services.seed_data import seed_database  # noqa: E402

# Ensure schema & seed data exist even when serverless runtime skips ASGI lifespan hooks.
try:
    Base.metadata.create_all(bind=engine)
    _db = SessionLocal()
    try:
        seed_database(_db)
    finally:
        _db.close()
except Exception:
    # Lifespan startup or first request handler will surface errors in logs.
    pass

__all__ = ["app"]
