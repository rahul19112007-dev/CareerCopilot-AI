from fastapi import APIRouter

from app.schemas.chat import ChatRequest

from app.ai.chat_engine import ask_ai

from app.ai.prompts import CHAT_SYSTEM_PROMPT

from app.services.chat_service import (
    save_message,
    get_history,
)

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"],
)


@router.post("")
async def chat(request: ChatRequest):

    history = [

        {
            "role": "system",
            "content": CHAT_SYSTEM_PROMPT,
        }

    ]

    previous = get_history(request.user_id)

    for msg in previous:

        history.append({

            "role": msg["role"],

            "content": msg["message"]

        })

    history.append({

        "role": "user",

        "content": request.message

    })

    answer = ask_ai(history)

    save_message(
        request.user_id,
        "user",
        request.message
    )

    save_message(
        request.user_id,
        "assistant",
        answer
    )

    return {

        "answer": answer

    }