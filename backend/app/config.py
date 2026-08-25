from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    PROJECT_NAME: str = "College ERP AI Chatbot"
    API_V1_STR: str = "/api/v1"
    
    # Environment
    ENVIRONMENT: str = "development"
    DEBUG: bool = True
    
    # Database
    DATABASE_URL: str = "sqlite:///./college_erp.db"
    
    # Supabase (Optional production integration)
    SUPABASE_URL: str = ""
    SUPABASE_ANON_KEY: str = ""
    SUPABASE_SERVICE_ROLE_KEY: str = ""
    
    # Security / JWT
    JWT_SECRET: str = "super-secret-jwt-key-college-erp-change-in-production-2026"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours
    
    # CORS
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
        "*"
    ]
    
    # AI / NLP Settings
    EMBEDDING_MODEL_NAME: str = "sentence-transformers/all-MiniLM-L6-v2"
    INTENT_CONFIDENCE_THRESHOLD: float = 0.40
    USE_LOCAL_LLM: bool = False
    LOCAL_LLM_MODEL_NAME: str = "google/flan-t5-small"
    
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()
