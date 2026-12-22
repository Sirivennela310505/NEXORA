from fastapi import APIRouter, Depends, HTTPException, status

from app.dependencies import get_current_user
from app.schemas.ai_navigator import AIRequest, AIResponse
from app.services.ai_service import chat_ai

router = APIRouter()


@router.post("/chat", response_model=AIResponse)
async def chat(request: AIRequest, current_user=Depends(get_current_user)):
    try:
        return await chat_ai(current_user.id, request)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))
