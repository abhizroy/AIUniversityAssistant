from datetime import datetime
from typing import List

from pydantic import BaseModel, Field


class Message(BaseModel):
    role: str
    content: str


class Chat(BaseModel):
    id: str | None = None

    user_id: str

    title: str

    messages: List[Message] = []

    created_at: datetime = Field(default_factory=datetime.utcnow)

    updated_at: datetime = Field(default_factory=datetime.utcnow)