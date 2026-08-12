from pydantic import BaseModel


class ChatRequest(BaseModel):

    user_id: str

    message: str

    resume: str | None = None

    job_description: str | None = None