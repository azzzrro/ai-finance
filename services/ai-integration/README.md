# AI Integration Service

FastAPI-based microservice for AI integration functionality with Dapr support.

## Prerequisites
- Python 3.8+
- pip
- Dapr runtime installed and running
- Dapr placement service running on port 50005
- Dapr sidecar configured with app-id: ai-integration

## How to Run

### Installation
```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### Running the Service
```bash
# From the ai-integration directory
python -m cmd.main

# Or directly
python cmd/main.py
```

The service will start on port 3001 with health endpoint at `http://localhost:3001/health`

## How to Add New Features

### 1. Add New Routes
Edit `app/__init__.py` and add routes in the `_setup_routes()` method:

```python
def _setup_routes(self):
    @self.app.get("/health")
    async def health_check():
        return {"status": "healthy", "service": self.deps.config.service_name}
    
    # Add your new routes here
    @self.app.post("/api/your-endpoint")
    async def your_endpoint():
        return {"message": "Your response"}
```

### 2. Add New Dependencies
Edit `dependencies/__init__.py` to add new services:

```python
class AppDependencies:
    def __init__(self, config: Config):
        self.config = config
        self.app = None
        # Add your dependencies here
        self.database = None
        self.external_api = None
```

### 3. Add Configuration Options
Edit `config/__init__.py` to add new config fields:

```python
class Config(BaseModel):
    port: int = 3001
    host: str = "0.0.0.0"
    service_name: str = "ai-integration"
    # Add your config options here
    database_url: str = "sqlite:///app.db"
    api_key: str = ""
```

### 4. Project Structure
```
ai-integration/
├── config/          # Configuration management
├── dependencies/    # Dependency injection container
├── app/            # Main application logic and routes
└── cmd/            # Entry point and server bootstrap
```

Each module follows dependency injection pattern for testability and maintainability.
