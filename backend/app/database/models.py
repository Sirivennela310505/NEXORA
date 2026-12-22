from datetime import datetime, timezone
from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Table,
    Text,
)
from sqlalchemy.orm import relationship

from app.database.database import Base


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


user_skills = Table(
    "user_skills",
    Base.metadata,
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    Column("skill_id", Integer, ForeignKey("skills.id", ondelete="CASCADE"), primary_key=True),
)

user_opportunities = Table(
    "user_opportunities",
    Base.metadata,
    Column("user_id", Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
    Column("opportunity_id", Integer, ForeignKey("opportunities.id", ondelete="CASCADE"), primary_key=True),
)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(120), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role = Column(String(32), default="student", nullable=False)
    roll_number = Column(String(40), unique=True, index=True, nullable=True)

    # Academic identity for strict track routing
    student_class = Column(String(20), nullable=False, default="btech")  # '10th' | 'inter' | 'btech'
    board_or_stream = Column(String(60), nullable=True)  # CBSE/ICSE/State | MPC/BiPC/MEC | B.Tech
    exam_track = Column(String(80), nullable=True)  # Board 95%+ | JEE Main | JEE Advanced | NEET | etc.
    btech_domain = Column(String(80), nullable=True)  # cse | ai_ml | cyber_cloud | ece | eee | mechanical | civil
    year_or_grade = Column(String(50), nullable=True)
    institution = Column(String(160), nullable=True)

    # Security & lockout tracking
    is_active = Column(Boolean, default=True, nullable=False)
    failed_login_attempts = Column(Integer, default=0, nullable=False)
    locked_until = Column(DateTime(timezone=True), nullable=True)
    last_login_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    onboarding = relationship("OnboardingProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    roadmap = relationship("Roadmap", back_populates="user", uselist=False, cascade="all, delete-orphan")
    assessments = relationship("Assessment", back_populates="user", cascade="all, delete-orphan")
    skills = relationship("Skill", secondary=user_skills, back_populates="users")
    opportunities = relationship("Opportunity", secondary=user_opportunities, back_populates="users")
    profile = relationship("UserProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    tasks = relationship("StudyTask", back_populates="user", cascade="all, delete-orphan")
    notes = relationship("StudyNote", back_populates="user", cascade="all, delete-orphan")


class OnboardingProfile(Base):
    __tablename__ = "onboarding_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, unique=True)
    goal = Column(String(255), nullable=False)
    education_stage = Column(String(80))
    current_skill_level = Column(String(50))
    known_technologies = Column(Text)
    experience_level = Column(String(50))
    study_time_per_week = Column(Integer, default=10)
    target_timeline_months = Column(Integer, default=6)
    learning_style = Column(String(40), default="Mixed")
    other_answers = Column(Text)
    created_at = Column(DateTime(timezone=True), default=utcnow)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)

    user = relationship("User", back_populates="onboarding")


class Skill(Base):
    __tablename__ = "skills"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), unique=True, nullable=False)
    track = Column(String(40), index=True, nullable=True)  # 10th | inter | btech
    domain = Column(String(60), index=True, nullable=True)
    description = Column(Text)

    users = relationship("User", secondary=user_skills, back_populates="skills")


class Roadmap(Base):
    __tablename__ = "roadmaps"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(255), nullable=False)
    goal = Column(String(255), nullable=False)
    student_class = Column(String(20), nullable=True)
    track_key = Column(String(80), nullable=True)
    progress = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), default=utcnow)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)

    user = relationship("User", back_populates="roadmap")
    stages = relationship("RoadmapStage", back_populates="roadmap", cascade="all, delete-orphan")


class RoadmapStage(Base):
    __tablename__ = "roadmap_stages"

    id = Column(Integer, primary_key=True, index=True)
    roadmap_id = Column(Integer, ForeignKey("roadmaps.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(255), nullable=False)
    order = Column(Integer, nullable=False)

    roadmap = relationship("Roadmap", back_populates="stages")
    topics = relationship("RoadmapTopic", back_populates="stage", cascade="all, delete-orphan")


class RoadmapTopic(Base):
    __tablename__ = "roadmap_topics"

    id = Column(Integer, primary_key=True, index=True)
    stage_id = Column(Integer, ForeignKey("roadmap_stages.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(Text)
    status = Column(String(30), default="Locked")  # Locked, Upcoming, In Progress, Completed
    estimated_duration_hours = Column(Integer, default=8)
    difficulty = Column(String(30), default="Beginner")
    resources = Column(Text, default="[]")
    order = Column(Integer, default=1)

    stage = relationship("RoadmapStage", back_populates="topics")
    progress = relationship("LearningProgress", back_populates="topic", uselist=False, cascade="all, delete-orphan")


class LearningProgress(Base):
    __tablename__ = "learning_progress"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    topic_id = Column(Integer, ForeignKey("roadmap_topics.id", ondelete="CASCADE"), nullable=False)
    status = Column(String(30), default="Not Started")
    started_at = Column(DateTime(timezone=True))
    completed_at = Column(DateTime(timezone=True))

    user = relationship("User")
    topic = relationship("RoadmapTopic", back_populates="progress")


class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(255), nullable=False)
    track_key = Column(String(80), nullable=True)
    created_at = Column(DateTime(timezone=True), default=utcnow)
    completed_at = Column(DateTime(timezone=True))
    score = Column(Integer)

    user = relationship("User", back_populates="assessments")
    attempts = relationship("AssessmentAttempt", back_populates="assessment", cascade="all, delete-orphan")


class AssessmentQuestion(Base):
    __tablename__ = "assessment_questions"

    id = Column(Integer, primary_key=True, index=True)
    track = Column(String(40), index=True, nullable=True)  # 10th | inter | btech
    domain = Column(String(80), index=True, nullable=True)  # board | jee | neet | cse | ece | etc.
    subject = Column(String(80), nullable=True)
    difficulty = Column(String(30), default="Intermediate")
    content = Column(Text, nullable=False)
    options = Column(Text, nullable=False)  # JSON array of options
    correct_option = Column(String(255), nullable=False)
    explanation = Column(Text, nullable=True)


class AssessmentAttempt(Base):
    __tablename__ = "assessment_attempts"

    id = Column(Integer, primary_key=True, index=True)
    assessment_id = Column(Integer, ForeignKey("assessments.id", ondelete="CASCADE"), nullable=False)
    question_id = Column(Integer, ForeignKey("assessment_questions.id", ondelete="CASCADE"), nullable=False)
    answer = Column(Text)
    is_correct = Column(Boolean)

    assessment = relationship("Assessment", back_populates="attempts")
    question = relationship("AssessmentQuestion")


class UserProfile(Base):
    __tablename__ = "user_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, unique=True)
    full_name = Column(String(120))
    email = Column(String(255))
    goal = Column(String(255))
    education_stage = Column(String(80))
    student_class = Column(String(20))
    board_or_stream = Column(String(60))
    exam_track = Column(String(80))
    btech_domain = Column(String(80))
    year_or_grade = Column(String(50))
    institution = Column(String(160))
    current_skill_level = Column(String(50))
    known_technologies = Column(Text)
    experience_level = Column(String(50))
    study_time_per_week = Column(Integer, default=10)
    target_timeline_months = Column(Integer, default=6)
    learning_style = Column(String(40), default="Mixed")
    bio = Column(Text)
    avatar_url = Column(String(255))

    user = relationship("User", back_populates="profile")


class Opportunity(Base):
    __tablename__ = "opportunities"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    organization = Column(String(160), nullable=True)
    category = Column(String(40), index=True, nullable=True)  # scholarship | exam | internship | job | fellowship | hackathon
    student_class = Column(String(20), index=True, nullable=True)  # 10th | inter | btech
    domain = Column(String(80), index=True, nullable=True)
    location = Column(String(120), nullable=True)
    eligibility = Column(Text, nullable=True)
    deadline = Column(String(80), nullable=True)
    compensation = Column(String(100), nullable=True)
    url = Column(String(500), nullable=True)
    description = Column(Text)
    related_goal = Column(String(120))

    users = relationship("User", secondary=user_opportunities, back_populates="opportunities")


class LearningResourceItem(Base):
    __tablename__ = "learning_resources"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(100), unique=True, index=True, nullable=False)
    title = Column(String(255), nullable=False)
    provider = Column(String(160), nullable=False)
    student_class = Column(String(20), index=True, nullable=False)  # 10th | inter | btech
    domain = Column(String(80), index=True, nullable=False)  # board | jee | neet | cse | ai_ml | etc.
    subject = Column(String(100), nullable=True)
    resource_type = Column(String(40), nullable=False)  # Video | Course | Practice | Book | Blueprint | Documentation
    difficulty = Column(String(30), default="Beginner")
    duration = Column(String(80), nullable=True)
    url = Column(String(500), nullable=False)
    summary = Column(Text, nullable=True)
    tags_json = Column(Text, default="[]")
    is_featured = Column(Boolean, default=False)


class StudyTask(Base):
    __tablename__ = "study_tasks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    category = Column(String(40), default="core")
    duration_minutes = Column(Integer, default=30)
    completed = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), default=utcnow)

    user = relationship("User", back_populates="tasks")


class StudyNote(Base):
    __tablename__ = "study_notes"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    subject = Column(String(100), default="General")
    content = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow)

    user = relationship("User", back_populates="notes")


class AIConversation(Base):
    __tablename__ = "ai_conversations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow)

    messages = relationship("AIMessage", back_populates="conversation", cascade="all, delete-orphan")


class AIMessage(Base):
    __tablename__ = "ai_messages"

    id = Column(Integer, primary_key=True, index=True)
    conversation_id = Column(Integer, ForeignKey("ai_conversations.id", ondelete="CASCADE"), nullable=False)
    role = Column(String(20))
    content = Column(Text)
    timestamp = Column(DateTime(timezone=True), default=utcnow)

    conversation = relationship("AIConversation", back_populates="messages")
