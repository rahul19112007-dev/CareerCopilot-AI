from fastapi import APIRouter
from pydantic import BaseModel

from app.ai.interview_engine import interview
from app.ai.interview_generate_engine import generate_questions

router = APIRouter(
    prefix="/interview",
    tags=["AI Interview"],
)


class InterviewGenerateRequest(BaseModel):
    role: str
    experience: str


class InterviewEvaluateRequest(BaseModel):
    question: str
    answer: str


@router.post("/generate")
async def generate(req: InterviewGenerateRequest):
    questions = generate_questions(
        req.role,
        req.experience,
    )

    return {
        "questions": questions
    }


@router.post("/evaluate")
async def evaluate(req: InterviewEvaluateRequest):
    return interview(
        req.question,
        req.answer,
    )