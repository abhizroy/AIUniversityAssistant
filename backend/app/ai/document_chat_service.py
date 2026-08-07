from app.repositories.document_repository import DocumentRepository
from app.ai.gemini_service import generate_response


async def ask_document(
    document_ids: list[str],
    question: str
):

    combined_content = ""

    for document_id in document_ids:

        document = await DocumentRepository.get_document(document_id)

        if document:

            combined_content += f"""
==========================
Filename: {document["filename"]}

{document["content"]}

==========================

"""

    if combined_content.strip() == "":

        return {
            "success": False,
            "message": "No valid documents found."
        }

    prompt = f"""
You are an AI University Assistant.

Answer ONLY using the uploaded documents below.

If the answer cannot be found in any document, reply exactly:

"I couldn't find that information in the uploaded documents."

Uploaded Documents:

{combined_content}

Student Question:

{question}

Answer:
"""

    answer = generate_response(prompt)

    return {

        "success": True,

        "answer": answer

    }