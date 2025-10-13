from fastapi import APIRouter, HTTPException
from handlers import AIHandler, HealthHandler
from models import AnalyzeRequest, AnalyzeResponse, HealthResponse


class AIRoutes:
    """Routes for AI integration endpoints"""

    def __init__(self, service_name: str):
        self.router = APIRouter()
        self.ai_handler = AIHandler()
        self.health_handler = HealthHandler(service_name)
        self._setup_routes()

    def _setup_routes(self):
        """Setup all routes"""

        @self.router.get("/health", response_model=HealthResponse)
        async def health_check():
            """Health check endpoint"""
            return await self.health_handler.handle_health_check()

        @self.router.post("/analyze", response_model=AnalyzeResponse)
        async def analyze_request(request: AnalyzeRequest):
            """Handle AI analysis requests from core-engine"""
            result = await self.ai_handler.handle_analyze_request(request)

            # If there's an error, raise HTTP exception
            if result.error:
                raise HTTPException(status_code=500, detail=result.error)

            return result
