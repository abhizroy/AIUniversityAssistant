from datetime import datetime

from bson import ObjectId

from app.database.mongodb import get_database
from app.ai.gemini_service import (
    generate_response,
    generate_chat_title
)


def get_chat_collection():
    db = get_database()
    return db["chats"]


# =====================================================
# Create Chat
# =====================================================

async def create_chat(user_id: str, title: str):
    chat_collection = get_chat_collection()

    chat = {
        "user_id": user_id,
        "title": title,
        "messages": [],
        "is_pinned": False,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }

    result = await chat_collection.insert_one(chat)

    return str(result.inserted_id)


# =====================================================
# Add Message
# =====================================================

async def add_message(chat_id: str, role: str, content: str):
    chat_collection = get_chat_collection()

    await chat_collection.update_one(
        {"_id": ObjectId(chat_id)},
        {
            "$push": {
                "messages": {
                    "role": role,
                    "content": content,
                    "timestamp": datetime.utcnow()
                }
            },
            "$set": {
                "updated_at": datetime.utcnow()
            }
        }
    )


# =====================================================
# Get One Chat
# =====================================================

async def get_chat(chat_id: str):
    chat_collection = get_chat_collection()

    chat = await chat_collection.find_one(
        {"_id": ObjectId(chat_id)}
    )

    if not chat:
        return None

    chat["id"] = str(chat["_id"])
    del chat["_id"]

    return chat


# =====================================================
# Get Chat History
# =====================================================

async def get_chat_history(chat_id: str, limit: int = 12):

    chat = await get_chat(chat_id)

    if not chat:
        return []

    messages = chat.get("messages", [])

    return messages[-limit:]


# =====================================================
# Get All Chats
# =====================================================

async def get_all_chats(user_id: str):
    chat_collection = get_chat_collection()

    chats = []

    cursor = chat_collection.find(
        {"user_id": user_id}
    ).sort([
        ("is_pinned", -1),
        ("updated_at", -1)
    ])

    async for chat in cursor:
        chat["id"] = str(chat["_id"])
        del chat["_id"]
        chats.append(chat)

    return chats


# =====================================================
# Delete Chat
# =====================================================

async def delete_chat(chat_id: str):
    chat_collection = get_chat_collection()

    result = await chat_collection.delete_one(
        {"_id": ObjectId(chat_id)}
    )

    return result.deleted_count > 0


# =====================================================
# Rename Chat
# =====================================================

async def rename_chat(chat_id: str, title: str):
    chat_collection = get_chat_collection()

    await chat_collection.update_one(
        {"_id": ObjectId(chat_id)},
        {
            "$set": {
                "title": title,
                "updated_at": datetime.utcnow()
            }
        }
    )

# =====================================================
# Pin / Unpin Chat
# =====================================================

async def toggle_pin_chat(chat_id: str):

    chat_collection = get_chat_collection()

    chat = await chat_collection.find_one(
        {"_id": ObjectId(chat_id)}
    )

    if not chat:
        return False

    new_value = not chat.get("is_pinned", False)

    await chat_collection.update_one(
        {"_id": ObjectId(chat_id)},
        {
            "$set": {
                "is_pinned": new_value,
                "updated_at": datetime.utcnow()
            }
        }
    )

    return new_value


# =====================================================
# Update Timestamp
# =====================================================

async def update_chat_timestamp(chat_id: str):
    chat_collection = get_chat_collection()

    await chat_collection.update_one(
        {"_id": ObjectId(chat_id)},
        {
            "$set": {
                "updated_at": datetime.utcnow()
            }
        }
    )


# =====================================================
# Send Message (AI)
# =====================================================

async def send_message(
    user_id: str,
    message: str,
    chat_id: str | None = None
):

    # Create new chat if needed
    if chat_id is None:

        try:

             title = generate_chat_title(message)

        except Exception:

            title = message[:40]

        if len(message) > 40:
            title += "..."

        chat_id = await create_chat(
            user_id=user_id,
            title=title
        )

    # Save user message

    history = await get_chat_history(chat_id)

    await add_message(
        chat_id=chat_id,
        role="user",
        content=message
    )


    try:

        ai_response = generate_response(
            prompt=message,
            history=history
        )

    except Exception as e:

        print("AI Error:", e)

        ai_response = (
            "Sorry, the AI service is currently unavailable. "
            "Please try again in a few moments."
        )
        # Save AI response
    await add_message(
        chat_id=chat_id,
        role="assistant",
        content=ai_response
    )

    # Update chat timestamp
    await update_chat_timestamp(chat_id)

    return {
        "chat_id": chat_id,
        "response": ai_response
    }


# =====================================================
# Wrapper Functions
# =====================================================

async def get_user_chats(user_id: str):
    return await get_all_chats(user_id)


async def get_chat_by_id(chat_id: str):
    return await get_chat(chat_id)


async def delete_user_chat(chat_id: str):
    return await delete_chat(chat_id)


async def rename_user_chat(chat_id: str, title: str):
    await rename_chat(chat_id, title)

    return {
        "success": True,
        "message": "Chat renamed successfully."
    }