from app.ai.groq_client import client


SYSTEM_PROMPT = """
You are one of the world's best FAANG-level resume writers.

Your task is to rewrite resumes professionally.

Goals:
- Make the resume ATS friendly.
- Improve grammar.
- Improve readability.
- Improve formatting.
- Use strong action verbs.
- Improve bullet points.
- Highlight achievements.
- Preserve every fact.
- Never invent skills.
- Never invent projects.
- Never invent experience.
- Never fabricate numbers.

Return ONLY the rewritten resume in Markdown.
"""


def rewrite_resume(resume_text: str, role: str | None = None):
    """
    Rewrite resume using Groq Llama 4.
    """

    if not resume_text.strip():
        raise ValueError("Resume text is empty.")

    user_prompt = f"""
Rewrite the following resume professionally.

Target Role:
{role if role else "General Software Engineer"}

Resume:

{resume_text}
"""

    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            temperature=0.25,
            max_tokens=4096,
            messages=[
                {
                    "role": "system",
                    "content": SYSTEM_PROMPT,
                },
                {
                    "role": "user",
                    "content": user_prompt,
                },
            ],
        )

        rewritten = completion.choices[0].message.content

        if rewritten is None:
            return ""

        return rewritten.strip()

    except Exception as e:
        raise Exception(f"Resume rewriting failed: {str(e)}")