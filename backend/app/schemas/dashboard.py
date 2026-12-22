from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class DashboardResponse(BaseModel):
    student_class: str
    track_key: str
    roll_number: Optional[str] = None
    total_items: int
    completed_items: int
    upcoming_items: int
    tasks_total: int = 0
    tasks_completed: int = 0
    assessments_taken: int = 0
    average_score: Optional[int] = None
    notes_count: int = 0
    resources_available: int = 0
    opportunities_available: int = 0
    skill_gap_score: int
    last_login: Optional[datetime] = None
