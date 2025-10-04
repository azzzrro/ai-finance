from typing import Optional
from config import Config

class AppDependencies:
    """Application dependencies container"""
    def __init__(self, config: Config):
        self.config = config
        self.app = None  # Will be set by the app module

def NewAppDependencies(config: Config) -> AppDependencies:
    """Create application dependencies container"""
    return AppDependencies(config=config)