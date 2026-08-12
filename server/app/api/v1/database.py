from fastapi import APIRouter

from app.core.database import supabase

router = APIRouter(
    prefix="/database",
    tags=["Database"],
)


@router.get("/status")
async def database_status():
    try:
        supabase.auth.get_session()

        return {
            "success": True,
            "message": "Supabase connection successful.",
        }

    except Exception as e:
        return {
            "success": False,
            "message": str(e),
        }