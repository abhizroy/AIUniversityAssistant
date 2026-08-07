from fastapi import APIRouter
from fastapi import Depends
from fastapi import UploadFile
from fastapi import File

from app.dependencies import get_current_user
from app.services.document_service import upload_document
from app.repositories.document_repository import DocumentRepository

router = APIRouter()


@router.post("/upload")
async def upload(

    file: UploadFile = File(...),

    user=Depends(get_current_user)

):

    return await upload_document(

        user["id"],

        file

    )


@router.get("/")
async def list_documents(

    user=Depends(get_current_user)

):

    return await DocumentRepository.get_documents(

        user["id"]

    )