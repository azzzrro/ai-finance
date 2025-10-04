import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

import uvicorn
from config import NewConfig
from dependencies import NewAppDependencies
from app import NewApp

def create_app():
    """Bootstrap application with dependency injection"""
    # Initialize config (could be from env, file, etc.)
    config = NewConfig()

    # Initialize dependencies container
    deps = NewAppDependencies(config)

    # Initialize app with injected dependencies
    app = NewApp(deps)

    return app

def run_server():
    """Run the server"""
    app = create_app()
    print(f"{app.deps.config.service_name} Service starting on port {app.deps.config.port}")
    uvicorn.run(
        app.app,
        host=app.deps.config.host,
        port=app.deps.config.port
    )

if __name__ == "__main__":
    run_server()
