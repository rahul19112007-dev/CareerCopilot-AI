from pydantic import BaseModel

class ATSResponse(BaseModel):
    overall_score: int
    keyword_score: int
    formatting_score: int
    ats_compatibility: int

    strengths: list[str]
    weaknesses: list[str]

    missing_keywords: list[str]

    technical_skills: list[str]

    soft_skills: list[str]

    grammar_issues: list[str]

    suggestions: list[str]

    summary: str

@router.post(
    "/analyze",
    response_model=ATSResponse
)