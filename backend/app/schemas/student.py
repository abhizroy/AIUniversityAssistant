from typing import Optional

from pydantic import BaseModel, EmailStr, Field


# ===========================
# Create Student
# ===========================

class StudentCreate(BaseModel):

    name: str = Field(..., min_length=3, max_length=100)

    email: EmailStr

    course: str

    year: str

    roll_number: Optional[str] = None


# ===========================
# Update Student
# ===========================

class StudentUpdate(BaseModel):

    name: Optional[str] = None

    email: Optional[EmailStr] = None

    course: Optional[str] = None

    year: Optional[str] = None

    roll_number: Optional[str] = None

    attendance: Optional[int] = None

    assignments: Optional[list[str]] = None

    is_active: Optional[bool] = None


# ===========================
# Student Response
# ===========================

class StudentResponse(BaseModel):

    id: str

    name: str

    email: EmailStr

    course: str

    year: str

    roll_number: Optional[str] = None

    attendance: int

    assignments: list[str] = []

    is_active: bool