from pydantic import BaseModel

class Config(BaseModel):
    """Application configuration model"""
    port: int = 3001
    host: str = "0.0.0.0"
    service_name: str = "ai-integration"

def NewConfig() -> Config:
    """Create new configuration instance"""
    return Config()