from fastapi import APIRouter

from app.database.mongodb import get_student_collection
from bson import ObjectId

router = APIRouter()


# ===========================
# Get Attendance
# ===========================

@router.get("/")
async def get_attendance():

    collection = get_student_collection()

    students = await collection.find().to_list(None)

    data = []

    for student in students:

        data.append({

            "id": str(student["_id"]),
            "name": student["name"],
            "email": student["email"],
            "course": student["course"],
            "attendance": student.get("attendance", 0)

        })

    return data


# ===========================
# Update Attendance
# ===========================

@router.put("/{student_id}")

async def update_attendance(student_id: str, body: dict):

    collection = get_student_collection()

    await collection.update_one(

        {

            "_id": ObjectId(student_id)

        },

        {

            "$set": {

                "attendance": body["attendance"]

            }

        }

    )

    return {

        "message": "Attendance Updated"

    }