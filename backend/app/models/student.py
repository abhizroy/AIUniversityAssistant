from datetime import datetime
from typing import Optional

from pydantic import BaseModel, EmailStr, Field


class Student(BaseModel):

    id: Optional[str] = None

    name: str = Field(..., min_length=3, max_length=100)

    email: EmailStr

    password: str

    course: str

    year: str

    roll_number: Optional[str] = None

    is_active: bool = True

    is_first_login: bool = True

    created_at: datetime = Field(default_factory=datetime.utcnow)

    updated_at: datetime = Field(default_factory=datetime.utcnow)