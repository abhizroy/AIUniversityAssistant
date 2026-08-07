from fastapi import APIRouter, Depends

from app.dependencies import get_current_user
from app.schemas.ai import ChatRequest
from app.ai.gemini_service import generate_response

router = APIRouter()


@router.post("/chat")
async def chat(
    request: ChatRequest,
    current_user=Depends(get_current_user)
):

    answer = generate_response(request.message)

    return {
        "question": request.message,
        "answer": answer
    }