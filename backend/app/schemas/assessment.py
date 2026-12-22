from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel


class AssessmentQuestionSchema(BaseModel):
    """Public question schema — deliberately omits correct_option to prevent cheating."""
    id: int
    subject: Optional[str] = None
    difficulty: Optional[str] = None
    content: str
    options: List[str] = []

    model_config = {"from_attributes": True}


class AssessmentStartResponse(BaseModel):
    assessment_id: int
    title: str
    track_key: Optional[str] = None
    questions: List[AssessmentQuestionSchema]


class AssessmentSubmitRequest(BaseModel):
    answers: List[str]


class QuestionReview(BaseModel):
    question_id: int
    selected_answer: str
    correct_option: str
    is_correct: bool
    explanation: Optional[str] = None


class AssessmentResultResponse(BaseModel):
    assessment_id: int
    score: int
    total: int
    percentage: int
    passed: bool
    feedback: Optional[str] = None
    review: List[QuestionReview] = []


class AssessmentSchema(BaseModel):
    id: int
    title: str
    track_key: Optional[str] = None
    created_at: datetime
    completed_at: Optional[datetime] = None
    score: Optional[int] = None

    model_config = {"from_attributes": True}
