from pydantic import BaseModel, Field
from typing import Optional

class OnboardingRequest(BaseModel):
    goal: str = Field(...)
    education_stage: Optional[str] = None
    current_skill_level: Optional[str] = None
    known_technologies: Optional[str] = None
    experience_level: Optional[str] = None
    study_time_per_week: Optional[int] = None
    target_timeline_months: Optional[int] = None
    learning_style: Optional[str] = None
    other_answers: Optional[str] = None

class OnboardingResponse(OnboardingRequest):
    id: int
    user_id: int

    model_config = {"from_attributes": True}
