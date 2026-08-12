from typing import Any

from app.ai.groq_client import client
from app.ai.prompts import CHAT_SYSTEM_PROMPT


MODEL_NAME = "llama-3.3-70b-versatile"


def ask_ai(history: list[dict[str, Any]] | None) -> str:
    """
    Generate an AI response using Groq.

    Parameters
    ----------
    history:
        Conversation messages in OpenAI/Groq format:
        [
            {"role": "system", "content": "..."},
            {"role": "user", "content": "..."},
            {"role": "assistant", "content": "..."},
        ]

    Returns
    -------
    str
        The generated assistant response.
    """

    # ---------------------------------------------------------
    # Validate history
    # ---------------------------------------------------------

    if not history:
        raise ValueError("Chat history cannot be empty.")

    # ---------------------------------------------------------
    # Copy history so the original list is never modified
    # ---------------------------------------------------------

    messages = list(history)

    # ---------------------------------------------------------
    # Make sure the system prompt exists
    # ---------------------------------------------------------

    has_system_prompt = any(
        isinstance(message, dict)
        and message.get("role") == "system"
        for message in messages
    )

    if not has_system_prompt and CHAT_SYSTEM_PROMPT:
        messages.insert(
            0,
            {
                "role": "system",
                "content": CHAT_SYSTEM_PROMPT,
            },
        )

    # ---------------------------------------------------------
    # Clean invalid messages
    # ---------------------------------------------------------

    cleaned_messages: list[dict[str, str]] = []

    for message in messages:

        if not isinstance(message, dict):
            continue

        role = message.get("role")
        content = message.get("content")

        if role not in {"system", "user", "assistant"}:
            continue

        if content is None:
            continue

        content = str(content).strip()

        if not content:
            continue

        cleaned_messages.append(
            {
                "role": role,
                "content": content,
            }
        )

    if not cleaned_messages:
        raise ValueError("No valid chat messages were provided.")

    # ---------------------------------------------------------
    # Call Groq
    # ---------------------------------------------------------

    try:

        completion = client.chat.completions.create(
            model=MODEL_NAME,
            temperature=0.4,
            messages=cleaned_messages,
        )

    except Exception as exc:

        # Keep the original error available to the backend logs
        print(
            f"[chat_engine] Groq request failed: "
            f"{type(exc).__name__}: {exc}"
        )

        raise RuntimeError(
            "The AI service is currently unavailable. "
            "Please try again in a moment."
        ) from exc

    # ---------------------------------------------------------
    # Extract response safely
    # ---------------------------------------------------------

    if not completion.choices:
        raise RuntimeError(
            "The AI service returned an empty response."
        )

    message = completion.choices[0].message

    if message is None:
        raise RuntimeError(
            "The AI service returned an invalid response."
        )

    content = message.content

    if not content:
        raise RuntimeError(
            "The AI service returned an empty message."
        )

    return content.strip()