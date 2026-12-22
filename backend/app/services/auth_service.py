from datetime import datetime, timedelta, timezone
from typing import Optional

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import (
    get_password_hash,
    validate_password_strength,
    verify_password,
)
from app.database import models
from app.schemas.auth import RegisterRequest
from app.services.roadmap_service import generate_roadmap

settings = get_settings()


def resolve_track_key(
    student_class: str,
    exam_track: Optional[str] = None,
    btech_domain: Optional[str] = None,
    board_or_stream: Optional[str] = None,
) -> str:
    sc = (student_class or "btech").lower()
    if sc == "10th":
        return "board"
    if sc == "inter":
        combined = f"{exam_track or ''} {board_or_stream or ''}".lower()
        if "neet" in combined or "bipc" in combined:
            return "neet"
        return "jee"
    dom = (btech_domain or "cse").lower()
    allowed = {"cse", "ai_ml", "cyber_cloud", "ece", "eee", "mechanical", "civil"}
    return dom if dom in allowed else "cse"


def _build_roll_number(db: Session, student_class: str) -> str:
    prefix_map = {"10th": "10", "inter": "INT", "btech": "BT"}
    prefix = prefix_map.get(student_class, "ST")
    year = datetime.now(timezone.utc).year
    count = db.query(models.User).count() + 1
    candidate = f"NXR-{prefix}-{year}-{count:04d}"
    while db.query(models.User).filter(models.User.roll_number == candidate).first():
        count += 1
        candidate = f"NXR-{prefix}-{year}-{count:04d}"
    return candidate


def _default_goal_title(req: RegisterRequest, track_key: str) -> str:
    if req.student_class == "10th":
        return f"Class 10 {req.board_or_stream or 'Board'} Excellence (95%+ Target)"
    if req.student_class == "inter":
        if track_key == "neet":
            return f"Inter ({req.board_or_stream or 'BiPC'}) & NEET UG Medical Mastery"
        return f"Inter ({req.board_or_stream or 'MPC'}) & {req.exam_track or 'JEE Main & Advanced'}"
    domain_labels = {
        "cse": "CSE / Software Engineering Placements",
        "ai_ml": "AI / ML & Data Science Engineer",
        "cyber_cloud": "Cybersecurity & Cloud Architecture",
        "ece": "ECE — VLSI, Embedded & Core Hardware",
        "eee": "EEE — Power Systems, EV & Automation",
        "mechanical": "Mechanical — CAD, EV Design & Core R&D",
        "civil": "Civil — Structural Design, BIM & Infra",
    }
    return f"B.Tech {domain_labels.get(track_key, 'Engineering Career Track')}"


def _seed_initial_tasks(db: Session, user_id: int, student_class: str, track_key: str) -> None:
    if student_class == "10th":
        items = [
            ("Solve 10 NCERT Real Numbers / Algebra problems", "practice", 35),
            ("Revise Light ray diagrams or Ohm's Law formulas", "core", 25),
            ("Practice 1 Board-style 5-mark Science/SST answer", "review", 20),
        ]
    elif student_class == "inter" and track_key == "neet":
        items = [
            ("Read 10 pages of NCERT Biology line-by-line + highlight", "core", 45),
            ("Solve 30 Biology assertion-reason & PYQ MCQs", "practice", 40),
            ("Revise 15 Physics formulas & solve 10 numericals", "review", 35),
        ]
    elif student_class == "inter":
        items = [
            ("Complete 1 JEE Concept Lecture & formula notes", "core", 50),
            ("Solve 15 JEE Main/Adv chapterwise PYQs (timed)", "practice", 45),
            ("Analyze errors from yesterday's practice set", "review", 25),
        ]
    else:
        domain_task = {
            "cse": "Solve 2 DSA problems (Arrays/Hashing/Trees) with time complexity",
            "ai_ml": "Build/refine 1 Jupyter notebook step (EDA or PyTorch model)",
            "cyber_cloud": "Complete 1 TryHackMe / PortSwigger security lab",
            "ece": "Practice 2 Verilog HDL / Embedded C peripheral exercises",
            "eee": "Simulate 1 circuit/motor model in MATLAB Simulink",
            "mechanical": "Model 1 CAD component or solve 1 FEA/Thermal problem",
            "civil": "Practice 1 AutoCAD/Revit plan or RCC design calculation",
        }.get(track_key, "Complete 1 core domain engineering exercise")
        items = [
            (domain_task, "practice", 45),
            ("Advance 1 milestone on your B.Tech domain roadmap", "core", 40),
            ("Update resume / GitHub / portfolio or apply to 2 internships", "career", 25),
        ]

    for title, category, mins in items:
        db.add(
            models.StudyTask(
                user_id=user_id,
                title=title,
                category=category,
                duration_minutes=mins,
                completed=False,
            )
        )


def get_user_by_email(db: Session, email: str) -> Optional[models.User]:
    return db.query(models.User).filter(models.User.email == email.strip().lower()).first()


def create_user(db: Session, req: RegisterRequest) -> models.User:
    normalized_email = req.email.strip().lower()
    if get_user_by_email(db, normalized_email):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email is already registered. Please sign in.",
        )

    strength_issues = validate_password_strength(req.password)
    if strength_issues:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=strength_issues[0],
        )

    if req.password != req.confirm_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Passwords do not match.",
        )

    track_key = resolve_track_key(
        req.student_class,
        exam_track=req.exam_track,
        btech_domain=req.btech_domain,
        board_or_stream=req.board_or_stream,
    )
    goal_title = _default_goal_title(req, track_key)
    roll_number = _build_roll_number(db, req.student_class)

    user = models.User(
        full_name=req.full_name.strip(),
        email=normalized_email,
        hashed_password=get_password_hash(req.password),
        role="student",
        roll_number=roll_number,
        student_class=req.student_class,
        board_or_stream=req.board_or_stream,
        exam_track=req.exam_track or (
            "Board Excellence" if req.student_class == "10th" else
            ("NEET UG" if track_key == "neet" else ("JEE Main & Advanced" if req.student_class == "inter" else "Campus Placements"))
        ),
        btech_domain=track_key if req.student_class == "btech" else None,
        year_or_grade=req.year_or_grade or (
            "Class 10" if req.student_class == "10th" else
            ("Inter (11th/12th)" if req.student_class == "inter" else "B.Tech Undergraduate")
        ),
        institution=(req.institution or "").strip() or None,
        is_active=True,
    )
    db.add(user)
    db.flush()

    education_stage_label = {
        "10th": "Class 10",
        "inter": "Intermediate (11th/12th)",
        "btech": "B.Tech / Engineering",
    }.get(req.student_class, "B.Tech / Engineering")

    profile = models.UserProfile(
        user_id=user.id,
        full_name=user.full_name,
        email=user.email,
        goal=goal_title,
        education_stage=education_stage_label,
        student_class=user.student_class,
        board_or_stream=user.board_or_stream,
        exam_track=user.exam_track,
        btech_domain=user.btech_domain,
        year_or_grade=user.year_or_grade,
        institution=user.institution,
        current_skill_level="Beginner",
        study_time_per_week=14 if req.student_class == "10th" else 24,
        target_timeline_months=9 if req.student_class == "10th" else 12,
        learning_style="Mixed",
    )
    db.add(profile)

    onboarding = models.OnboardingProfile(
        user_id=user.id,
        goal=goal_title,
        education_stage=education_stage_label,
        current_skill_level="Beginner",
        study_time_per_week=14 if req.student_class == "10th" else 24,
        target_timeline_months=9 if req.student_class == "10th" else 12,
        learning_style="Mixed",
    )
    db.add(onboarding)

    _seed_initial_tasks(db, user.id, req.student_class, track_key)
    db.flush()

    generate_roadmap(db, user.id)
    db.refresh(user)
    return user


def authenticate_user(db: Session, email: str, password: str) -> Optional[models.User]:
    user = get_user_by_email(db, email)
    if not user:
        return None

    now = datetime.now(timezone.utc)
    if user.locked_until:
        locked_until = user.locked_until
        if locked_until.tzinfo is None:
            locked_until = locked_until.replace(tzinfo=timezone.utc)
        if locked_until > now:
            remaining = max(1, int((locked_until - now).total_seconds() // 60))
            raise HTTPException(
                status_code=status.HTTP_423_LOCKED,
                detail=f"Account temporarily locked due to repeated failed attempts. Try again in {remaining} min.",
            )
        user.locked_until = None
        user.failed_login_attempts = 0

    if not verify_password(password, user.hashed_password):
        user.failed_login_attempts = (user.failed_login_attempts or 0) + 1
        if user.failed_login_attempts >= settings.MAX_FAILED_LOGIN_ATTEMPTS:
            user.locked_until = now + timedelta(minutes=settings.LOCKOUT_MINUTES)
        db.commit()
        return None

    user.failed_login_attempts = 0
    user.locked_until = None
    user.last_login_at = now
    db.commit()
    db.refresh(user)
    return user


def change_user_password(db: Session, user: models.User, current_password: str, new_password: str) -> None:
    if not verify_password(current_password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect.",
        )
    issues = validate_password_strength(new_password)
    if issues:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=issues[0],
        )
    user.hashed_password = get_password_hash(new_password)
    db.commit()
