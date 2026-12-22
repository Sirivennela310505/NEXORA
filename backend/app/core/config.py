import os
import secrets
from functools import lru_cache
from pydantic import Field
from pydantic_settings import BaseSettings


def _default_secret() -> str:
    env_secret = os.getenv("JWT_SECRET_KEY", "").strip()
    if env_secret and env_secret != "supersecretkey" and len(env_secret) >= 32:
        return env_secret
    # Persist a generated secret in backend/.jwt_secret so restarts keep valid tokens in local dev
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


class Settings(BaseSettings):
    APP_NAME: str = Field(default="NEXORA Student Management Platform")
    APP_ENV: str = Field(default="development")
    DATABASE_URL: str = Field(default="sqlite:///./nexora.db")
    JWT_SECRET_KEY: str = Field(default_factory=_default_secret)
    ACCESS_TOKEN_EXPIRE_MINUTES: int = Field(default=60 * 12)  # 12 hours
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
