import json

from app.ai.groq_client import client


def generate_questions(role: str, experience: str):
    prompt = f"""
You are an expert FAANG interviewer.

Generate exactly 10 interview questions.

Role:
{role}

Experience:
{experience}

Rules:
- Mix technical and HR questions.
- Start with easy questions and gradually increase difficulty.
- Return ONLY a valid JSON array.

Example:

[
  "Tell me about yourself.",
  "Explain OOP.",
  "What is polymorphism?"
]
"""

    completion = client.chat.completions.create(
        model="meta-llama/llama-4-scout-17b-16e-instruct",
        temperature=0.5,
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
    )

    response = completion.choices[0].message.content.strip()

    # Remove markdown if the model wraps the JSON in ```json ... ```
    response = response.replace("```json", "").replace("```", "").strip()

    try:
        questions = json.loads(response)

        if isinstance(questions, list):
            return questions

    except Exception:
        pass

    # Fallback: split lines if JSON parsing fails
    lines = [
        line.strip("-•1234567890. ").strip()
        for line in response.split("\n")
        if line.strip()
    ]

    return lines