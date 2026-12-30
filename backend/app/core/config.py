import os
import secrets
from functools import lru_cache
from pydantic import Field, field_validator
from pydantic_settings import BaseSettings


def _default_secret() -> str:
    env_secret = os.getenv("JWT_SECRET_KEY", "").strip()
    if env_secret and env_secret != "supersecretkey" and len(env_secret) >= 32:
        return env_secret
    # On serverless (e.g. Vercel), the project filesystem is read-only; /tmp is writable per instance.
    # For multi-instance production stability, always set JWT_SECRET_KEY in environment variables.
    if os.getenv("VERCEL") or os.getenv("AWS_LAMBDA_FUNCTION_NAME"):
        secret_file = "/tmp/.nexora_jwt_secret"
    else:
        secret_file = os.path.join(os.path.dirname(__file__), "..", "..", ".jwt_secret")
    try:
        if os.path.exists(secret_file):
            with open(secret_file, "r", encoding="utf-8") as fh:
                saved = fh.read().strip()
                if len(saved) >= 32:
                    return saved
        generated = secrets.token_urlsafe(48)
        with open(secret_file, "w", encoding="utf-8") as fh:
            fh.write(generated)
        return generated
    except OSError:
        return secrets.token_urlsafe(48)


def _default_database_url() -> str:
    env_url = (
        os.getenv("DATABASE_URL", "").strip()
        or os.getenv("POSTGRES_URL", "").strip()
        or os.getenv("POSTGRES_PRISMA_URL", "").strip()
    )
    if env_url:
        # Normalize legacy postgres:// URLs for SQLAlchemy 2.0
        if env_url.startswith("postgres://"):
            return env_url.replace("postgres://", "postgresql://", 1)
        return env_url
    if os.getenv("VERCEL") or os.getenv("AWS_LAMBDA_FUNCTION_NAME"):
        return "sqlite:////tmp/nexora.db"
    return "sqlite:///./nexora.db"


class Settings(BaseSettings):
    APP_NAME: str = Field(default="NEXORA Student Management Platform")
    APP_ENV: str = Field(default="development")
    DATABASE_URL: str = Field(default_factory=_default_database_url)
    JWT_SECRET_KEY: str = Field(default_factory=_default_secret)

    @field_validator("DATABASE_URL", mode="before")
    @classmethod
    def _normalize_database_url(cls, value):
        raw = str(value or "").strip()
        if not raw:
            return _default_database_url()
        if raw.startswith("postgres://"):
            return raw.replace("postgres://", "postgresql://", 1)
        return raw
    ACCESS_TOKEN_EXPIRE_MINUTES: int = Field(default=60 * 24 * 30)  # 30 days
    ALGORITHM: str = Field(default="HS256")
    FRONTEND_URL: str = Field(default="http://localhost:5173")
    ALLOWED_ORIGINS: str = Field(
        default="http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173,http://127.0.0.1:4173"
    )
    MAX_FAILED_LOGIN_ATTEMPTS: int = Field(default=5)
    LOCKOUT_MINUTES: int = Field(default=15)
    LLM_API_URL: str = Field(default="")
    LLM_API_KEY: str = Field(default="")
    GEMINI_API_KEY: str = Field(default="")
    VITE_GEMINI_API_KEY: str = Field(default="")

    model_config = {
        "env_file": os.path.join(os.path.dirname(__file__), "..", "..", "..", ".env"),
        "env_file_encoding": "utf-8",
        "extra": "ignore",
    }

    def get_cors_origins(self) -> list[str]:
        origins = [o.strip() for o in self.ALLOWED_ORIGINS.split(",") if o.strip()]
        if self.FRONTEND_URL and self.FRONTEND_URL not in origins:
            origins.append(self.FRONTEND_URL)
        return origins


@lru_cache()
def get_settings() -> Settings:
    return Settings()
