from datetime import datetime

from fastapi import HTTPException

from app.auth.hashing import hash_password
from app.repositories.student_repository import StudentRepository


class StudentService:

    # ==========================================================
    # Create Student
    # ==========================================================

    @staticmethod
    async def create_student(student):

        existing_student = await StudentRepository.get_student_by_email(
            student.email
        )

        if existing_student:

            raise HTTPException(

                status_code=400,

                detail="Student already exists with this email."

            )

        new_student = {

            "name": student.name,

            "email": student.email,

            "password": hash_password(student.email),

            "course": student.course,

            "year": student.year,

            "roll_number": student.roll_number,

            # NEW
            "attendance": 0,

            # NEW
            "assignments": [],

            "is_active": True,

            "is_first_login": True,

            "created_at": datetime.utcnow(),

            "updated_at": datetime.utcnow()

        }

        student_id = await StudentRepository.create_student(
            new_student
        )

        return {

            "message": "Student Created Successfully",

            "student_id": student_id

        }

    # ==========================================================
    # Get All Students
    # ==========================================================

    @staticmethod
    async def get_all_students():

        students = await StudentRepository.get_all_students()

        result = []

        for student in students:

            student["id"] = str(student["_id"])

            del student["_id"]

            if "password" in student:
                del student["password"]

            if "attendance" not in student:
                student["attendance"] = 0

            if "assignments" not in student:
                student["assignments"] = []

            if "created_at" in student:
                student["created_at"] = student["created_at"].isoformat()

            if "updated_at" in student:
                student["updated_at"] = student["updated_at"].isoformat()

            result.append(student)

        return result

    # ==========================================================
    # Get Single Student
    # ==========================================================

    @staticmethod
    async def get_student(student_id: str):

        student = await StudentRepository.get_student(student_id)

        if not student:
            return None

        student["id"] = str(student["_id"])

        del student["_id"]

        if "password" in student:
            del student["password"]

        if "attendance" not in student:
            student["attendance"] = 0

        if "assignments" not in student:
            student["assignments"] = []

        if "created_at" in student:
            student["created_at"] = student["created_at"].isoformat()

        if "updated_at" in student:
            student["updated_at"] = student["updated_at"].isoformat()

        return student

    # ==========================================================
    # Update Student
    # ==========================================================

    @staticmethod
    async def update_student(student_id: str, data: dict):

        data["updated_at"] = datetime.utcnow()

        await StudentRepository.update_student(

            student_id,

            data

        )

        return {

            "message": "Student Updated Successfully"

        }

    # ==========================================================
    # Delete Student
    # ==========================================================

    @staticmethod
    async def delete_student(student_id: str):

        await StudentRepository.delete_student(

            student_id

        )

        return {

            "message": "Student Deleted Successfully"

        }