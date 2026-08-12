from pydantic import BaseModel


class JobMatchRequest(BaseModel):
    resume: str
    desired_position: str = ""
    preferred_location: str = ""
    nationality: str = ""
    experience: str = "Fresher"