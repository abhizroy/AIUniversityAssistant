import os

from datetime import datetime

from fastapi import UploadFile

from app.repositories.document_repository import DocumentRepository
from app.services.document_parser import extract_document_text

UPLOAD_FOLDER = "uploads"


async def upload_document(

    user_id: str,

    file: UploadFile

):

    os.makedirs(

        UPLOAD_FOLDER,

        exist_ok=True

    )

    filepath = os.path.join(

        UPLOAD_FOLDER,

        file.filename

    )

    with open(

        filepath,

        "wb"

    ) as buffer:

        buffer.write(

            await file.read()

        )

    extracted_text = extract_document_text(

        filepath,

        file.filename

    )

    document = {

        "user_id": user_id,

        "filename": file.filename,

        "file_type": file.content_type,

        "path": filepath,

        "content": extracted_text,

        "uploaded_at": datetime.utcnow()

    }

    document_id = await DocumentRepository.create_document(

        document

    )

    return {

        "id": document_id,

        "filename": file.filename,

        "characters": len(extracted_text)

    }