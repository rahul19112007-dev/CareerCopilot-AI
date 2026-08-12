from fastapi import APIRouter, HTTPException

from app.schemas.job_match_request import JobMatchRequest
from app.ai.job_match_engine import generate_job_matches

router = APIRouter(
    prefix="/job-match",
    tags=["Job Match"],
)


@router.post("/")
async def job_match(req: JobMatchRequest):
    """
    Generate AI-powered job matches from the user's resume.

    The request fields are passed to the AI engine using
    the same parameter names expected by the engine.
    """
    try:
        result = generate_job_matches(
            resume=req.resume,
            position=req.desired_position,
            location=req.preferred_location,
            nationality=req.nationality,
            experience=req.experience,
        )

        if not isinstance(result, dict):
            raise HTTPException(
                status_code=500,
                detail="Job Match AI returned an invalid response.",
            )

        return result

    except HTTPException:
        raise

    except Exception as e:
        print(f"[Job Match Error] {type(e).__name__}: {e}")

        raise HTTPException(
            status_code=500,
            detail=f"Job Match AI failed: {str(e)}",
        )

