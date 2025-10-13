from pydantic import BaseModel


class AnalyzeRequest(BaseModel):
    """Request model for AI analysis"""
    model_name: str
    prompt: str


class AnalyzeResponse(BaseModel):
    """Response model for AI analysis"""
    suggestion: str = ""
    error: str = ""


class HealthResponse(BaseModel):
    """Response model for health checks"""
    status: str
    service: str
