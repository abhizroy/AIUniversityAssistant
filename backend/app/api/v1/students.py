from fastapi import APIRouter, HTTPException, status

from app.schemas.student import StudentCreate, StudentUpdate
from app.services.student_service import StudentService

router = APIRouter()


# ==========================================================
# Create Student
# ==========================================================

@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_student(student: StudentCreate):

    try:

        return await StudentService.create_student(student)

    except Exception as e:

        raise HTTPException(

            status_code=status.HTTP_400_BAD_REQUEST,

            detail=str(e)

        )


# ==========================================================
# Get All Students
# ==========================================================

@router.get("/")
async def get_all_students():

    return await StudentService.get_all_students()


# ==========================================================
# Get Single Student
# ==========================================================

@router.get("/{student_id}")
async def get_student(student_id: str):

    student = await StudentService.get_student(student_id)

    if student is None:

        raise HTTPException(

            status_code=status.HTTP_404_NOT_FOUND,

            detail="Student not found"

        )

    return student


# ==========================================================
# Update Student
# ==========================================================

@router.put("/{student_id}")
async def update_student(

    student_id: str,

    student: StudentUpdate

):

    return await StudentService.update_student(

        student_id,

        student.model_dump(exclude_none=True)

    )


# ==========================================================
# Delete Student
# ==========================================================

@router.delete("/{student_id}")
async def delete_student(student_id: str):

    return await StudentService.delete_student(student_id)