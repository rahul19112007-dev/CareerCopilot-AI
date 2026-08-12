import json
from typing import Any

from app.ai.groq_client import client
from app.ai.prompts import JOB_MATCH_PROMPT

MODEL = "llama-3.3-70b-versatile"

def generate_job_matches(
    resume: str,
    position: str = "",
    location: str = "",
    nationality: str = "",
    experience: str = "Fresher",
) -> dict[str, Any]:
    """
    Analyze a resume and generate personalized AI job matches.

    IMPORTANT:
    - No demo jobs are generated here.
    - No hard-coded match percentage is generated here.
    - The AI must calculate the match from the supplied resume
      and user preferences.
    """

    if not resume or not resume.strip():
        raise ValueError("Resume text is required.")

    resume = resume.strip()
    position = (position or "").strip()
    location = (location or "").strip()
    nationality = (nationality or "").strip()
    experience = (experience or "Fresher").strip()

    user_prompt = f"""
Analyze the following candidate for personalized job matching.

========================
CANDIDATE RESUME
================

{resume}

========================
JOB PREFERENCES
===============

Desired Position:
{position or "Not specified"}

Preferred Location:
{location or "Not specified"}

Nationality:
{nationality or "Not specified"}

Experience Level:
{experience}

========================
REQUIREMENTS
============

Use ONLY information supported by the resume and the supplied preferences.

Generate personalized job recommendations.

For every recommended job:

1. Calculate a realistic match percentage based on the candidate's actual skills,
   education, experience and the job requirements.
2. Explain why the candidate matches.
3. Identify important missing skills.
4. Do not invent candidate experience.
5. Do not use fixed/demo match percentages.
6. Do not return generic placeholder jobs.
7. Rank jobs from highest match to lowest match.

Return ONLY valid JSON.
"""

    try:
        completion = client.chat.completions.create(
            model=MODEL,
            temperature=0.3,
            response_format={"type": "json_object"},
            messages=[
                {
                    "role": "system",
                    "content": JOB_MATCH_PROMPT,
                },
                {
                    "role": "user",
                    "content": user_prompt,
                },
            ],
        )
    except Exception as e:
        raise RuntimeError(f"Groq Job Match request failed: {str(e)}") from e

    content = completion.choices[0].message.content

    if not content:
        raise RuntimeError("Groq Job Match returned an empty response.")

    try:
        result = json.loads(content)
    except json.JSONDecodeError as e:
        raise RuntimeError(f"Groq returned invalid JSON: {str(e)}") from e

    if not isinstance(result, dict):
        raise RuntimeError("Groq Job Match response must be a JSON object.")

    return _normalize_job_match_result(result)


def _normalize_job_match_result(
    result: dict[str, Any],
) -> dict[str, Any]:
    """
    Normalize the AI response so the React frontend receives predictable fields.
    """

    jobs = result.get("jobs", [])

    if not isinstance(jobs, list):
        jobs = []

    normalized_jobs = []

    for index, job in enumerate(jobs):
        if not isinstance(job, dict):
            continue

        normalized_job = {
            "id": job.get("id", f"ai-job-{index + 1}"),
            "company": job.get("company", "Company not specified"),
            "title": job.get("title", "Position not specified"),
            "location": job.get("location", "Location not specified"),
            "salary": job.get("salary", "Not specified"),
            "experience": job.get("experience", "Not specified"),
            "mode": job.get("mode", "Not specified"),
            "match": _safe_match_score(job.get("match", job.get("match_percentage"))),
            "description": job.get("description", ""),
            "required_skills": _safe_list(job.get("required_skills")),
            "matching_skills": _safe_list(job.get("matching_skills")),
            "missing_skills": _safe_list(job.get("missing_skills")),
            "why_match": job.get("why_match", job.get("match_reason", "")),
        }

        normalized_jobs.append(normalized_job)

    normalized_jobs.sort(key=lambda job: job["match"], reverse=True)

    for index, job in enumerate(normalized_jobs):
        job["rank"] = index + 1

    top_job = normalized_jobs[0] if normalized_jobs else None

    resume_score = _safe_optional_score(result.get("resume_score"))

    if resume_score is None and top_job:
        resume_score = top_job["match"]

    return {
        "success": True,
        "resume_name": result.get("resume_name", ""),
        "full_name": result.get("full_name", ""),
        "education": result.get("education", ""),
        "skills": _safe_list(result.get("skills")),
        "resume_score": resume_score,
        "ai_summary": result.get(
            "ai_summary",
            result.get("match_summary", result.get("summary", "")),
        ),
        "top_recommendation": result.get("top_recommendation", top_job),
        "missing_skills": _safe_list(result.get("missing_skills")),
        "gap_analysis": _safe_list(result.get("gap_analysis")),
        "jobs": normalized_jobs,
    }


def _safe_list(value: Any) -> list[Any]:
    """Always return a list."""

    if isinstance(value, list):
        return value

    if isinstance(value, str) and value.strip():
        return [value.strip()]

    return []


def _safe_match_score(value: Any) -> int:
    """
    Convert an AI match score into an integer between 0 and 100.

    If the AI doesn't provide a valid score, return 0 rather than
    inventing a percentage.
    """

    try:
        score = float(value)
    except (TypeError, ValueError):
        return 0

    return max(0, min(100, round(score)))


def _safe_optional_score(value: Any):
    """Return None when there is no valid score."""

    if value is None:
        return None

    try:
        score = float(value)
    except (TypeError, ValueError):
        return None

    return max(0, min(100, round(score)))

