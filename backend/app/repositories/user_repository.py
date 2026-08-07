from datetime import datetime

from bson import ObjectId

from app.database.mongodb import get_database


class UserRepository:

    # ==========================================================
    # Get User By Email
    # ==========================================================

    @staticmethod
    async def get_user_by_email(email: str):

        db = get_database()

        return await db.users.find_one(
            {
                "email": email
            }
        )

    # ==========================================================
    # Create User / Admin
    # ==========================================================

    @staticmethod
    async def create_user(user: dict):

        db = get_database()

        result = await db.users.insert_one(user)

        return result.inserted_id

    # ==========================================================
    # Get User By ID
    # ==========================================================

    @staticmethod
    async def get_user_by_id(user_id: str):

        db = get_database()

        return await db.users.find_one(
            {
                "_id": ObjectId(user_id)
            }
        )

    # ==========================================================
    # Get All Admins
    # ==========================================================

    @staticmethod
    async def get_all_admins():

        db = get_database()

        admins = await db.users.find(
            {
                "role": {
                    "$in": [
                        "admin",
                        "super_admin"
                    ]
                }
            }
        ).to_list(length=None)

        result = []

        for admin in admins:

            result.append({

                "id": str(admin["_id"]),

                "name": admin.get("name", ""),

                "email": admin.get("email", ""),

                "role": (
                    "Super Admin"
                    if admin.get("protected", False)
                    else "Admin"
                ),

                "protected": admin.get(
                    "protected",
                    False
                ),

                "is_active": admin.get(
                    "is_active",
                    True
                ),

                "created_at": admin.get(
                    "created_at"
                ),

                "updated_at": admin.get(
                    "updated_at"
                )

            })

        # Super Admin always on top
        result.sort(
            key=lambda x: (
                not x["protected"],
                x["name"].lower()
            )
        )

        return result

    # ==========================================================
    # Update Admin
    # ==========================================================

    @staticmethod
    async def update_admin(
        admin_id: str,
        data: dict
    ):

        db = get_database()

        data["updated_at"] = datetime.utcnow()

        await db.users.update_one(

            {
                "_id": ObjectId(admin_id)
            },

            {
                "$set": data
            }

        )

        return True

    # ==========================================================
    # Delete Admin
    # ==========================================================

    @staticmethod
    async def delete_admin(admin_id: str):

        db = get_database()

        await db.users.delete_one(
            {
                "_id": ObjectId(admin_id)
            }
        )

        return True