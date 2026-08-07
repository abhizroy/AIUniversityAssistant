from fastapi import APIRouter

from app.api.v1.health import router as health_router
from app.api.v1.auth import router as auth_router
from app.api.v1.dashboard import router as dashboard_router
from app.api.v1.ai import router as ai_router
from app.api.v1.chat import router as chat_router
from app.api.v1.document import router as document_router
from app.api.v1.document_chat import router as document_chat_router
from app.api.v1.attendance import router as attendance_router
from app.api.v1.admins import router as admin_router
# NEW

from app.api.v1.students import router as student_router

api_router = APIRouter()


# ==========================================================
# Health
# ==========================================================

api_router.include_router(
    health_router,
    prefix="/api/v1",
    tags=["Health"]
)


# ==========================================================
# Authentication
# ==========================================================

api_router.include_router(
    auth_router,
    prefix="/api/v1/auth",
    tags=["Authentication"]
)


# ==========================================================
# Dashboard
# ==========================================================

api_router.include_router(
    dashboard_router,
    prefix="/api/v1/dashboard",
    tags=["Dashboard"]
)


# ==========================================================
# AI Assistant
# ==========================================================

api_router.include_router(
    ai_router,
    prefix="/api/v1/ai",
    tags=["AI Assistant"]
)


# ==========================================================
# Chat History
# ==========================================================

api_router.include_router(
    chat_router,
    prefix="/api/v1/chat",
    tags=["Chat History"]
)


# ==========================================================
# Documents
# ==========================================================

api_router.include_router(
    document_router,
    prefix="/api/v1/document",
    tags=["Documents"]
)


# ==========================================================
# Document Chat
# ==========================================================

api_router.include_router(
    document_chat_router,
    prefix="/api/v1/document-chat",
    tags=["Document Chat"]
)


# ==========================================================
# Students
# ==========================================================

api_router.include_router(
    student_router,
    prefix="/api/v1/students",
    tags=["Students"]
)

api_router.include_router(

    attendance_router,

    prefix="/api/v1/attendance",

    tags=["Attendance"]

)

# ==========================================================
# Admins
# ==========================================================

api_router.include_router(

    admin_router,

    prefix="/api/v1/admins",

    tags=["Admins"]

)