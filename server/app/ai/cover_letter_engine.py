from app.ai.groq_client import client

SYSTEM_PROMPT = """
You are an expert career coach and professional cover letter writer.

Generate a modern, ATS-friendly, personalized cover letter.

Rules:
- Professional tone
- No fake experience
- Highlight relevant skills
- Mention achievements from the resume
- Explain why the candidate fits the job
- Keep between 300-450 words
- Return only the cover letter in Markdown.
"""


def generate_cover_letter(
    resume: str,
    job_description: str,
    company: str,
    position: str
):

    completion = client.chat.completions.create(
        model="meta-llama/llama-4-scout-17b-16e-instruct",
        temperature=0.4,
        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": f"""
Company:
{company}

Position:
{position}

Resume:
{resume}

Job Description:
{job_description}
"""
            }
        ]
    )

    return completion.choices[0].message.content