from app.api.v1.ats import router as ats_router
from app.api.v1.resume import router as resume_router
from app.api.v1.database import router as database_router
from fastapi import APIRouter
from app.api.v1.chat import router as chat_router
from app.api.v1.rewrite import router as rewrite_router
from app.api.v1.cover_letter import router as cover_router
from app.api.v1.job_match import router as job_match_router
from app.api.v1.interview import router as interview_router

from app.schemas.common import APIResponse
from app.api.v1.auth import router as auth_router

router = APIRouter()

router.include_router(ats_router)
router.include_router(auth_router)
router.include_router(database_router)
router.include_router(resume_router)
router.include_router(chat_router)
router.include_router(rewrite_router)
router.include_router(cover_router)
router.include_router(job_match_router)
router.include_router(interview_router)


@router.get("/health", response_model=APIResponse)
async def health():
    return APIResponse(
        message="CareerCopilot API is running."
    )