from datetime import datetime

from bson import ObjectId

from app.database.mongodb import get_student_collection


class StudentRepository:

    @staticmethod
    async def create_student(student: dict):

        collection = get_student_collection()

        result = await collection.insert_one(student)

        return str(result.inserted_id)

    @staticmethod
    async def get_student_by_email(email: str):

        collection = get_student_collection()

        return await collection.find_one(
            {
                "email": email
            }
        )

    @staticmethod
    async def get_all_students():

        collection = get_student_collection()

        return await collection.find().to_list(length=None)

    @staticmethod
    async def get_student(student_id: str):

        collection = get_student_collection()

        return await collection.find_one(
            {
                "_id": ObjectId(student_id)
            }
        )

    @staticmethod
    async def update_student(student_id: str, data: dict):

        collection = get_student_collection()

        data["updated_at"] = datetime.utcnow()

        await collection.update_one(
            {
                "_id": ObjectId(student_id)
            },
            {
                "$set": data
            }
        )

        return True

    @staticmethod
    async def delete_student(student_id: str):

        collection = get_student_collection()

        await collection.delete_one(
            {
                "_id": ObjectId(student_id)
            }
        )

        return True