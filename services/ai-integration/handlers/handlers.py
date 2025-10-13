from models import AnalyzeRequest, AnalyzeResponse, HealthResponse
from services import AIServiceManager


class AIHandler:
    """Handler for AI-related operations"""

    def __init__(self):
        self.ai_manager = AIServiceManager()

    async def handle_analyze_request(self, request: AnalyzeRequest) -> AnalyzeResponse:
        """Handle AI analysis request"""
        try:
            # Analyze the prompt using the specified model
            suggestion = await self.ai_manager.analyze_with_model(
                request.model_name,
                request.prompt
            )

            return AnalyzeResponse(
                suggestion=suggestion,
                error=""
            )

        except ValueError as e:
            # Model not supported or configuration error
            error_msg = f"Configuration error: {str(e)}"
            return AnalyzeResponse(
                suggestion="",
                error=error_msg
            )
        except Exception as e:
            # Generic AI service error
            error_msg = f"AI service error: {str(e)}"
            return AnalyzeResponse(
                suggestion="",
                error=error_msg
            )


class HealthHandler:
    """Handler for health check operations"""

    def __init__(self, service_name: str):
        self.service_name = service_name

    async def handle_health_check(self) -> HealthResponse:
        """Handle health check request"""
        return HealthResponse(
            status="healthy",
            service=self.service_name
        )
