from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.auth.security import verify_access_token

from app.repositories.user_repository import UserRepository
from app.repositories.student_repository import StudentRepository

security = HTTPBearer()


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):

    token = credentials.credentials

    payload = verify_access_token(token)

    if payload is None:

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or Expired Token"
        )

    # ==========================================================
    # ADMIN
    # ==========================================================

    if payload["role"] != "student":

        user = await UserRepository.get_user_by_id(
            payload["sub"]
        )

        if user is None:

            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User no longer exists."
            )

        if not user.get("is_active", True):

            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Account has been disabled."
            )

        return {

            "id": str(user["_id"]),

            "name": user["name"],

            "email": user["email"],

            "role": user["role"],

            "protected": user.get("protected", False),

            "is_active": user.get("is_active", True)

        }

    # ==========================================================
    # STUDENT
    # ==========================================================

    student = await StudentRepository.get_student(
        payload["sub"]
    )

    if student is None:

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Student no longer exists."
        )

    if not student.get("is_active", True):

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Student account has been disabled."
        )

    return {

        "id": str(student["_id"]),

        "name": student["name"],

        "email": student["email"],

        "role": "student",

        "course": student.get("course"),

        "year": student.get("year"),

        "roll_number": student.get("roll_number"),

        "attendance": student.get("attendance", 0),

        "assignments": student.get("assignments", []),

        "is_first_login": student.get("is_first_login", True),

        "is_active": student.get("is_active", True)

    }