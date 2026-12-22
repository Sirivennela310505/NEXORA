from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import auth_rate_limiter, create_access_token, decode_access_token
from app.database import models
from app.database.database import get_db
from app.schemas import auth as auth_schemas
from app.services import auth_service

router = APIRouter()
settings = get_settings()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")


def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> models.User:
    payload = decode_access_token(token)
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired session token.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    try:
        uid = int(user_id)
    except (TypeError, ValueError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Malformed session token.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    user = db.query(models.User).filter(models.User.id == uid).first()
    if not user or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Account not found or inactive.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user


@router.post("/register", response_model=auth_schemas.RegisterResponse, status_code=status.HTTP_201_CREATED)
def register(
    request_body: auth_schemas.RegisterRequest,
    http_request: Request,
    db: Session = Depends(get_db),
):
    client_ip = http_request.client.host if http_request.client else "unknown"
    auth_rate_limiter.check(f"register:{client_ip}")
    user = auth_service.create_user(db, request_body)
    return auth_schemas.RegisterResponse(
        message="Registration successful! You can now sign in to your personalized student portal.",
        user=auth_schemas.UserResponse.model_validate(user),
    )


@router.post("/login", response_model=auth_schemas.TokenResponse)
def login(
    request_body: auth_schemas.LoginRequest,
    http_request: Request,
    db: Session = Depends(get_db),
):
    client_ip = http_request.client.host if http_request.client else "unknown"
    auth_rate_limiter.check(f"login:{client_ip}:{request_body.email.lower()}")
    user = auth_service.authenticate_user(db, request_body.email, request_body.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = create_access_token(
        data={
            "sub": str(user.id),
            "role": user.role,
            "student_class": user.student_class,
        }
    )
    return auth_schemas.TokenResponse(
        access_token=access_token,
        expires_in_minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES,
        user=auth_schemas.UserResponse.model_validate(user),
    )


@router.post("/logout")
def logout(_current_user: models.User = Depends(get_current_user)):
    return {"message": "Signed out successfully."}


@router.get("/me", response_model=auth_schemas.UserResponse)
def read_current_user(current_user: models.User = Depends(get_current_user)):
    return auth_schemas.UserResponse.model_validate(current_user)


@router.post("/change-password")
def change_password(
    body: auth_schemas.ChangePasswordRequest,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    auth_service.change_user_password(db, current_user, body.current_password, body.new_password)
    return {"message": "Password updated successfully."}
