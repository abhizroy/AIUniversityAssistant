from fastapi import APIRouter, Depends, HTTPException

from app.dependencies import get_current_user

from app.schemas.chat import (
    MessageRequest,
    RenameChatRequest
)

from app.services.chat_service import (
    send_message,
    get_all_chats,
    get_chat,
    delete_chat,
    rename_chat,
    toggle_pin_chat
)

router = APIRouter()


# ==========================
# Send Message
# ==========================

@router.post("/")
async def chat(
    request: MessageRequest,
    user=Depends(get_current_user)
):
    return await send_message(
        user["id"],
        request.message,
        request.chat_id
    )


# ==========================
# Chat History
# ==========================

@router.get("/")
async def all_chats(
    user=Depends(get_current_user)
):
    return await get_all_chats(user["id"])


# ==========================
# Single Chat
# ==========================

@router.get("/{chat_id}")
async def single_chat(
    chat_id: str,
    user=Depends(get_current_user)
):
    chat = await get_chat(chat_id)

    if not chat:
        raise HTTPException(
            status_code=404,
            detail="Chat not found"
        )

    return chat


# ==========================
# Rename Chat
# ==========================

@router.put("/{chat_id}")
async def rename(
    chat_id: str,
    request: RenameChatRequest,
    user=Depends(get_current_user)
):
    await rename_chat(
        chat_id,
        request.title
    )

    return {
        "message": "Chat renamed successfully"
    }

# ==========================
# Pin / Unpin Chat
# ==========================

@router.patch("/{chat_id}/pin")
async def pin_chat(
    chat_id: str,
    user=Depends(get_current_user)
):

    pinned = await toggle_pin_chat(chat_id)

    return {
        "success": True,
        "is_pinned": pinned
    }


# ==========================
# Delete Chat
# ==========================

@router.delete("/{chat_id}")
async def remove_chat(
    chat_id: str,
    user=Depends(get_current_user)
):
    success = await delete_chat(chat_id)

    if not success:
        raise HTTPException(
            status_code=404,
            detail="Chat not found"
        )

    return {
        "message": "Chat deleted successfully"
    }