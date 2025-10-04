from fastapi import FastAPI
from dependencies import AppDependencies

class App:
    """Main application class with injected dependencies"""
    def __init__(self, deps: AppDependencies):
        self.deps = deps
        self.app = FastAPI(title=f"{self.deps.config.service_name} Service")

        # Setup routes with dependency injection
        self._setup_routes()

    def _setup_routes(self):
        @self.app.get("/health")
        async def health_check():
            print(f"AI Integration: Received health check request")
            return {
                "status": "healthy",
                "service": self.deps.config.service_name
            }

def NewApp(deps: AppDependencies) -> App:
    """Create application with injected dependencies"""
    return App(deps=deps)