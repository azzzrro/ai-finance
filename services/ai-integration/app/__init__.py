from fastapi import FastAPI
from dependencies import AppDependencies
from routes import AIRoutes
import dapr.clients

class App:
    """Main application class with injected dependencies"""
    def __init__(self, deps: AppDependencies):
        self.deps = deps
        self.app = FastAPI(title=f"{self.deps.config.service_name} Service")

        # Initialize Dapr client
        self.dapr_client = dapr.clients.DaprClient()

        # Setup routes with dependency injection
        self._setup_routes()

    def _setup_routes(self):
        """Setup all routes using the separated route handlers"""
        ai_routes = AIRoutes(self.deps.config.service_name)
        self.app.include_router(ai_routes.router)

    def close(self):
        """Close Dapr client"""
        if self.dapr_client:
            self.dapr_client.close()

def NewApp(deps: AppDependencies) -> App:
    """Create application with injected dependencies"""
    return App(deps=deps)