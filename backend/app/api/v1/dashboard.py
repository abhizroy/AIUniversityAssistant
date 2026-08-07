from fastapi import APIRouter, Depends, HTTPException

from app.dependencies import get_current_user
from app.repositories.student_repository import StudentRepository

router = APIRouter()


@router.get("/")
async def dashboard(current_user=Depends(get_current_user)):

    student = await StudentRepository.get_student(
        current_user["id"]
    )

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found."
        )

    return {

        "user": {

            "id": str(student["_id"]),

            "name": student["name"],

            "email": student["email"],

            "course": student.get("course"),

            "year": student.get("year"),

            "roll_number": student.get("roll_number")

        },

        "stats": {

            "courses": student.get(
                "course",
                []
            ),

            "attendance": student.get(
                "attendance",
                0
            ),

            "assignments": len(
                student.get(
                    "assignments",
                    []
                )
            ),

            "ai_chats": 0

        },

        "classes": student.get(
            "classes",
            []
        ),

        "assignments": student.get(
            "assignments",
            []
        )

    }