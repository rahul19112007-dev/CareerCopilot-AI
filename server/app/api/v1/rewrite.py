from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.ai.rewrite_engine import rewrite_resume

router = APIRouter(
    prefix="/rewrite",
    tags=["Resume Rewrite"],
)


class RewriteRequest(BaseModel):
    resume: str
    role: str | None = None


@router.post("")
async def rewrite(req: RewriteRequest):
    try:
        rewritten = rewrite_resume(
            req.resume,
            req.role,
        )

        return {
            "success": True,
            "rewritten_resume": rewritten,
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )