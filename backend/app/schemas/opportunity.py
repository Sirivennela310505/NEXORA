from typing import Optional
from pydantic import BaseModel


class OpportunityResponse(BaseModel):
    id: int
    title: str
    organization: Optional[str] = None
    category: Optional[str] = None
    student_class: Optional[str] = None
    domain: Optional[str] = None
    location: Optional[str] = None
    eligibility: Optional[str] = None
    deadline: Optional[str] = None
    compensation: Optional[str] = None
    url: Optional[str] = None
    description: Optional[str] = None
    related_goal: Optional[str] = None

    model_config = {"from_attributes": True}
