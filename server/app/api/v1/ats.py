from fastapi import APIRouter
from pydantic import BaseModel

from app.ai.ats_engine import analyze_resume

router = APIRouter(
    prefix="/ats",
    tags=["ATS"],
)


class ATSRequest(BaseModel):
    resume_text: str
    job_description: str = ""


@router.post("/analyze")
async def ats(request: ATSRequest):
    result = analyze_resume(
        resume=request.resume_text,
        job_description=request.job_description,
    )

    return result