from fastapi import APIRouter
from pydantic import BaseModel

from app.ai.cover_letter_engine import generate_cover_letter

router = APIRouter(
    prefix="/cover-letter",
    tags=["AI Cover Letter"]
)


class CoverLetterRequest(BaseModel):
    resume: str
    job_description: str
    company: str
    position: str


@router.post("/")
async def cover_letter(req: CoverLetterRequest):

    letter = generate_cover_letter(
        resume=req.resume,
        job_description=req.job_description,
        company=req.company,
        position=req.position
    )

    return {
        "cover_letter": letter
    }