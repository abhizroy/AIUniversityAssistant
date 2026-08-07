from motor.motor_asyncio import AsyncIOMotorClient

from app.config import settings


class MongoDB:

    client: AsyncIOMotorClient | None = None

    database = None


mongodb = MongoDB()


async def connect_to_mongo():

    mongodb.client = AsyncIOMotorClient(settings.MONGODB_URI)

    mongodb.database = mongodb.client[settings.DATABASE_NAME]

    print("✅ MongoDB Connected")


async def close_mongo_connection():

    if mongodb.client:

        mongodb.client.close()

        print("MongoDB Closed")


def get_database():

    return mongodb.database


# ===========================
# Collections
# ===========================

def get_user_collection():
    return mongodb.database["users"]


def get_chat_collection():
    return mongodb.database["chats"]

# ===========================
# Student Collection
# ===========================

def get_student_collection():
    return mongodb.database["students"]


# ===========================
# Attendance Collection
# ===========================

def get_attendance_collection():
    return mongodb.database["attendance"]



# ===========================
# Course Collection
# ===========================

def get_course_collection():
    return mongodb.database["courses"]