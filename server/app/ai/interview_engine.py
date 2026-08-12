import json

from app.ai.groq_client import client
from app.ai.prompts import INTERVIEW_SYSTEM_PROMPT


def interview(question, answer):

    completion = client.chat.completions.create(

        model="llama-3.3-70b-versatile",

        temperature=0.4,

        response_format={"type": "json_object"},

        messages=[
            {
                "role": "system",
                "content": INTERVIEW_SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": f"""
Current Question

{question}

Candidate Answer

{answer}
"""
            }
        ]
    )

    return json.loads(
        completion.choices[0].message.content
    )