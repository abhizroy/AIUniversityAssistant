from fastapi import APIRouter, HTTPException, status

from app.schemas.user import UserCreate
from app.repositories.user_repository import UserRepository
from app.auth.hashing import hash_password

router = APIRouter()


# ==========================================================
# Get All Admins
# ==========================================================

@router.get("/")
async def get_admins():

    return await UserRepository.get_all_admins()


# ==========================================================
# Create Admin
# ==========================================================

@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_admin(admin: UserCreate):

    existing = await UserRepository.get_user_by_email(
        admin.email
    )

    if existing:

        raise HTTPException(
            status_code=400,
            detail="Admin already exists."
        )

    user = {

        "name": admin.name,

        "email": admin.email,

        "password": hash_password(admin.password),

        "role": "admin",

        "protected": False,

        "is_active": True

    }

    admin_id = await UserRepository.create_user(user)

    return {

        "message": "Admin Created Successfully",

        "id": str(admin_id)

    }


# ==========================================================
# Update Admin
# ==========================================================

@router.put("/{admin_id}")
async def update_admin(
    admin_id: str,
    admin: dict
):

    db_admin = await UserRepository.get_user_by_id(admin_id)

    if db_admin is None:

        raise HTTPException(
            status_code=404,
            detail="Admin not found."
        )

    # Super Admin cannot be edited
    if db_admin.get("protected", False):

        raise HTTPException(
            status_code=403,
            detail="Super Admin cannot be modified."
        )

    if "password" in admin and admin["password"]:

        admin["password"] = hash_password(
            admin["password"]
        )

    await UserRepository.update_admin(
        admin_id,
        admin
    )

    return {

        "message": "Admin Updated Successfully"

    }


# ==========================================================
# Delete Admin
# ==========================================================

@router.delete("/{admin_id}")
async def delete_admin(admin_id: str):

    db_admin = await UserRepository.get_user_by_id(admin_id)

    if db_admin is None:

        raise HTTPException(
            status_code=404,
            detail="Admin not found."
        )

    # Super Admin cannot be deleted
    if db_admin.get("protected", False):

        raise HTTPException(
            status_code=403,
            detail="Super Admin cannot be deleted."
        )

    await UserRepository.delete_admin(admin_id)

    return {

        "message": "Admin Deleted Successfully"

    }