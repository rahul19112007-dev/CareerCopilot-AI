from app.core.database import supabase

TABLE_NAME = "chat_messages"


def save_message(user_id: str, role: str, message: str):
    """
    Save one chat message to Supabase.
    """
    response = (
        supabase
        .table(TABLE_NAME)
        .insert({
            "user_id": user_id,
            "role": role,
            "message": message,
        })
        .execute()
    )

    return response.data


def get_history(user_id: str, limit: int = 20):
    """
    Get the most recent chat messages for a user.

    Messages are returned in chronological order.
    """
    limit = max(1, min(limit, 100))

    response = (
        supabase
        .table(TABLE_NAME)
        .select("*")
        .eq("user_id", user_id)
        .order("created_at", desc=True)
        .limit(limit)
        .execute()
    )

    messages = response.data or []

    # We queried newest first so we could efficiently limit
    # the number of rows. Reverse them for AI conversation order.
    messages.reverse()

    return messages
