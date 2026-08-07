from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from pydantic import BaseModel

from app.dependencies import get_current_user
from app.ai.document_chat_service import ask_document

router = APIRouter()


class DocumentQuestion(BaseModel):

    document_ids: list[str]

    question: str


@router.post("/ask")
async def ask_document_question(

    request: DocumentQuestion,

    current_user=Depends(get_current_user)

):

    try:

        result = await ask_document(

            document_ids=request.document_ids,

            question=request.question

        )

        return result

    except Exception as e:

        print("Document Chat Error:", e)

        raise HTTPException(

            status_code=500,

            detail="Unable to process the document."

        )