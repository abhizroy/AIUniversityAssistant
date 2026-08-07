from datetime import datetime
from typing import Optional

from pydantic import BaseModel, EmailStr, Field


class User(BaseModel):

    id: Optional[str] = None

    name: str = Field(..., min_length=3, max_length=100)

    email: EmailStr

    password: str

    role: str = "student"

    # -----------------------
    # Student Information
    # -----------------------

    course: Optional[str] = None

    year: Optional[str] = None

    roll_number: Optional[str] = None

    attendance: int = 0

    is_first_login: bool = True

    # -----------------------

    is_active: bool = True

    created_at: datetime = Field(default_factory=datetime.utcnow)

    updated_at: datetime = Field(default_factory=datetime.utcnow)