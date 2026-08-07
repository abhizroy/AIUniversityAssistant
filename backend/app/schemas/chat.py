from pydantic import BaseModel
from typing import List


class ChatCreate(BaseModel):
    title: str


class MessageRequest(BaseModel):
    message: str
    chat_id: str | None = None


class Message(BaseModel):
    role: str
    content: str


class ChatResponse(BaseModel):
    id: str
    title: str
    messages: List[Message]


class RenameChatRequest(BaseModel):
    title: str