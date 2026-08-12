from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # App
    APP_NAME: str = "CareerCopilot AI"
    APP_VERSION: str = "1.0.0"
    APP_DESCRIPTION: str = "AI Career Assistant"

    # Groq
    GROQ_API_KEY: str
    GROQ_MODEL: str = "meta-llama/llama-4-scout-17b-16e-instruct"

    # Supabase
    SUPABASE_URL: str
    SUPABASE_KEY: str

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
    )


settings = Settings()