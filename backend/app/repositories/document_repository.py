from bson import ObjectId

from app.database.mongodb import get_database


class DocumentRepository:

    @staticmethod
    async def create_document(document: dict):

        db = get_database()

        result = await db.documents.insert_one(document)

        return str(result.inserted_id)

    @staticmethod
    async def get_documents(user_id: str):

        db = get_database()

        cursor = db.documents.find(
            {
                "user_id": user_id
            }
        ).sort(
            "uploaded_at",
            -1
        )

        documents = []

        async for doc in cursor:

            doc["id"] = str(doc["_id"])

            del doc["_id"]

            documents.append(doc)

        return documents

    @staticmethod
    async def get_document(document_id: str):

        db = get_database()

        document = await db.documents.find_one(
            {
                "_id": ObjectId(document_id)
            }
        )

        if not document:
            return None

        document["id"] = str(document["_id"])

        del document["_id"]

        return document