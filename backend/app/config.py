from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):

    # ======================================================
    # Project Information
    # ======================================================

    PROJECT_NAME: str
    PROJECT_VERSION: str

    # ======================================================
    # Server Configuration
    # ======================================================

    HOST: str
    PORT: int

    # ======================================================
    # Frontend Configuration
    # ======================================================

    FRONTEND_URL: str

    # ======================================================
    # MongoDB Configuration
    # ======================================================

    MONGODB_URI: str
    DATABASE_NAME: str

    # ======================================================
    # JWT Configuration
    # ======================================================

    JWT_SECRET_KEY: str
    JWT_ALGORITHM: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int

    GEMINI_API_KEY: str
    OPENROUTER_API_KEY: str

    # ======================================================
    # Application Configuration
    # ======================================================

    DEFAULT_USER_ROLE: str
    PASSWORD_MIN_LENGTH: int
    LOG_LEVEL: str

    # ======================================================
    # Load .env
    # ======================================================

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )


settings = Settings()