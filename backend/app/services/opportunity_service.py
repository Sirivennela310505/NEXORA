from typing import Optional
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.models import Opportunity, user_opportunities


def get_all_opportunities(
    db: Session,
    student_class: Optional[str] = None,
    domain: Optional[str] = None,
):
    query = db.query(Opportunity)
    if student_class:
        query = query.filter(Opportunity.student_class == student_class)
    if domain:
        query = query.filter((Opportunity.domain == domain) | (Opportunity.related_goal == "B.Tech All"))
    return query.all()


def save_user_opportunity(db: Session, user_id: int, opportunity_id: int):
    opp = db.query(Opportunity).filter_by(id=opportunity_id).first()
    if not opp:
        return None
    existing = db.execute(
        select(user_opportunities).where(
            user_opportunities.c.user_id == user_id,
            user_opportunities.c.opportunity_id == opportunity_id,
        )
    ).first()
    if existing:
        return opp
    db.execute(user_opportunities.insert().values(user_id=user_id, opportunity_id=opportunity_id))
    db.commit()
    return opp
