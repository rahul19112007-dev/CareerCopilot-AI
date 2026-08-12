import json

from app.ai.groq_client import client
from app.ai.prompts import ATS_PROMPT


def analyze_resume(resume: str, job_description: str = ""):
    """
    Analyze a resume using Groq and return a normalized
    ATS response for the frontend.
    """

    if not job_description:
        job_description = (
            "General Software Engineer / AI-ML Engineer "
            "role requiring Python, Java, C++, "
            "Machine Learning, Git, SQL, Cloud,"
            " Communication, Problem Solving."
        )

    completion = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        response_format={"type": "json_object"},
        messages=[
            {
                "role": "system",
                "content": ATS_PROMPT,
            },
            {
                "role": "user",
                "content": f"""
Analyze this resume against the job description.

Return ONLY valid JSON.

Required JSON schema:

{{
    "score": 0-100,
    "matched": [],
    "missing": [],
    "suggestions": [],
    "strengths": [],
    "weaknesses": [],
    "technical_skills": [],
    "soft_skills": [],
    "grammar_issues": [],
    "summary": ""
}}

Resume:
{resume}

Job Description:
{job_description}
""",
            },
        ],
    )

    raw = completion.choices[0].message.content

    try:

        data = json.loads(raw)

        return {
            "score": data.get(
                "score",
                data.get(
                    "overall_score",
                    0,
                ),
            ),

            "matched": data.get(
                "matched",
                [],
            ),

            "missing": data.get(
                "missing",
                data.get(
                    "missing_keywords",
                    [],
                ),
            ),

            "suggestions": data.get(
                "suggestions",
                [],
            ),

            "strengths": data.get(
                "strengths",
                [],
            ),

            "weaknesses": data.get(
                "weaknesses",
                [],
            ),

            "technical_skills": data.get(
                "technical_skills",
                [],
            ),

            "soft_skills": data.get(
                "soft_skills",
                [],
            ),

            "grammar_issues": data.get(
                "grammar_issues",
                [],
            ),

            "summary": data.get(
                "summary",
                "",
            ),
        }

    except Exception:

        return {
            "score": 0,
            "matched": [],
            "missing": [],
            "suggestions": [
                "Unable to analyze this resume."
            ],
            "strengths": [],
            "weaknesses": [],
            "technical_skills": [],
            "soft_skills": [],
            "grammar_issues": [],
            "summary": "Failed to parse AI response.",
        }