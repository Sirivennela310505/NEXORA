import json
from datetime import datetime, timezone
from typing import Optional

from sqlalchemy.orm import Session

from app.database import models
from app.services.auth_service import resolve_track_key


def _pick_questions_for_user(db: Session, user: models.User, override_domain: Optional[str] = None, limit: int = 5):
    track_key = override_domain or resolve_track_key(
        user.student_class,
        exam_track=user.exam_track,
        btech_domain=user.btech_domain,
        board_or_stream=user.board_or_stream,
    )
    questions = (
        db.query(models.AssessmentQuestion)
        .filter(
            models.AssessmentQuestion.track == user.student_class,
            models.AssessmentQuestion.domain == track_key,
        )
        .limit(limit)
        .all()
    )
    if not questions:
        questions = (
            db.query(models.AssessmentQuestion)
            .filter(models.AssessmentQuestion.track == user.student_class)
            .limit(limit)
            .all()
        )
    if not questions:
        questions = db.query(models.AssessmentQuestion).limit(limit).all()
    return track_key, questions


def create_assessment(db: Session, user_id: int, override_domain: Optional[str] = None):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise ValueError("User not found")

    track_key, questions = _pick_questions_for_user(db, user, override_domain=override_domain)
    assessment = models.Assessment(
        user_id=user_id,
        title=f"{user.student_class.upper()} ({track_key.upper()}) Diagnostic Quiz",
        track_key=track_key,
    )
    db.add(assessment)
    db.flush()

    for q in questions:
        db.add(
            models.AssessmentAttempt(
                assessment_id=assessment.id,
                question_id=q.id,
                answer=None,
                is_correct=False,
            )
        )
    db.commit()
    db.refresh(assessment)
    return assessment, questions


def parse_options(raw_options: str) -> list[str]:
    try:
        parsed = json.loads(raw_options or "[]")
        return parsed if isinstance(parsed, list) else []
    except json.JSONDecodeError:
        return []


def evaluate_assessment(db: Session, user_id: int, assessment_id: int, answers: list[str]):
    assessment = (
        db.query(models.Assessment)
        .filter(models.Assessment.id == assessment_id, models.Assessment.user_id == user_id)
        .first()
    )
    if not assessment:
        raise ValueError("Assessment not found")

    attempts = (
        db.query(models.AssessmentAttempt)
        .filter(models.AssessmentAttempt.assessment_id == assessment_id)
        .order_by(models.AssessmentAttempt.id)
        .all()
    )

    score = 0
    review = []
    for idx, attempt in enumerate(attempts):
        selected = answers[idx] if idx < len(answers) else ""
        attempt.answer = selected
        is_correct = (attempt.question.correct_option == selected)
        attempt.is_correct = is_correct
        if is_correct:
            score += 1
        review.append(
            {
                "question_id": attempt.question_id,
                "selected_answer": selected,
                "correct_option": attempt.question.correct_option,
                "is_correct": is_correct,
                "explanation": attempt.question.explanation,
            }
        )

    total = len(attempts)
    percentage = round((score / total) * 100) if total else 0
    assessment.score = percentage
    assessment.completed_at = datetime.now(timezone.utc)
    db.commit()

    passed = percentage >= 60
    feedback = (
        f"Great job! You scored {score}/{total} ({percentage}%). Keep building momentum."
        if passed
        else f"You scored {score}/{total} ({percentage}%). Review the explanations below and revisit foundational modules."
    )
    return {
        "score": score,
        "total": total,
        "percentage": percentage,
        "passed": passed,
        "feedback": feedback,
        "review": review,
    }


def get_assessment(db: Session, user_id: int, assessment_id: int):
    return (
        db.query(models.Assessment)
        .filter(models.Assessment.id == assessment_id, models.Assessment.user_id == user_id)
        .first()
    )
