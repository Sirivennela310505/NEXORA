from datetime import datetime
from typing import Literal, Optional
from pydantic import BaseModel, EmailStr, Field

StudentClass = Literal["10th", "inter", "btech"]


class RegisterRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)
    confirm_password: str = Field(..., min_length=8, max_length=128)
    student_class: StudentClass
    board_or_stream: Optional[str] = Field(default=None, max_length=60)
    exam_track: Optional[str] = Field(default=None, max_length=80)
    btech_domain: Optional[str] = Field(default=None, max_length=80)
    year_or_grade: Optional[str] = Field(default=None, max_length=50)
    institution: Optional[str] = Field(default=None, max_length=160)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=1, max_length=128)


class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str = Field(..., min_length=8, max_length=128)


class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    role: str = "student"
    roll_number: Optional[str] = None
    student_class: str
    board_or_stream: Optional[str] = None
    exam_track: Optional[str] = None
    btech_domain: Optional[str] = None
    year_or_grade: Optional[str] = None
    institution: Optional[str] = None
    is_active: bool = True
    last_login_at: Optional[datetime] = None
    created_at: Optional[datetime] = None

    model_config = {"from_attributes": True}


class RegisterResponse(BaseModel):
    message: str
    user: UserResponse


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in_minutes: int = 720
    user: UserResponse
