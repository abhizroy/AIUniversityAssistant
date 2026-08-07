from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status

from app.auth.hashing import hash_password, verify_password
from app.auth.security import create_access_token
from app.dependencies import get_current_user

from app.repositories.user_repository import UserRepository
from app.repositories.student_repository import StudentRepository

from app.schemas.user import UserCreate, UserLogin

router = APIRouter()


# ==========================================================
# Register (Optional)
# ==========================================================

@router.post("/register", status_code=status.HTTP_201_CREATED)
async def register(user: UserCreate):

    existing_user = await UserRepository.get_user_by_email(user.email)

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    new_user = {

        "name": user.name,

        "email": user.email,

        "password": hash_password(user.password),

        "role": "student",

        "is_active": True,

        "created_at": datetime.utcnow(),

        "updated_at": datetime.utcnow()

    }

    user_id = await UserRepository.create_user(new_user)

    return {

        "message": "User registered successfully",

        "user_id": str(user_id)

    }


# ==========================================================
# LOGIN
# ==========================================================

@router.post("/login")
async def login(user: UserLogin):

    # ======================================================
    # ADMIN LOGIN
    # ======================================================

    db_user = await UserRepository.get_user_by_email(user.email)

    if db_user is not None:

        if not db_user.get("is_active", True):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Account is disabled."
            )

        if not verify_password(user.password, db_user["password"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )

        access_token = create_access_token(
            {
                "sub": str(db_user["_id"]),
                "email": db_user["email"],
                "role": db_user["role"]
            }
        )

        return {

            "message": "Login Successful",

            "access_token": access_token,

            "token_type": "bearer",

            "user": {

                "id": str(db_user["_id"]),

                "name": db_user["name"],

                "email": db_user["email"],

                "role": db_user["role"],

                "protected": db_user.get("protected", False),

                "is_active": db_user.get("is_active", True)

            }

        }

    # ======================================================
    # STUDENT LOGIN
    # ======================================================

    student = await StudentRepository.get_student_by_email(user.email)

    if student is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    if not student.get("is_active", True):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Student account disabled."
        )

    if not verify_password(user.password, student["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        {
            "sub": str(student["_id"]),
            "email": student["email"],
            "role": "student"
        }
    )

    return {

        "message": "Login Successful",

        "access_token": access_token,

        "token_type": "bearer",

        "user": {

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

    }


# ==========================================================
# CURRENT USER
# ==========================================================

@router.get("/me")
async def get_profile(current_user=Depends(get_current_user)):

    return {

        "message": "Authenticated User",

        "user": current_user

    }