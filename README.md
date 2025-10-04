# AI Finance - Docker Setup

## Quick Start

### Prerequisites
- Docker
- Docker Compose

### Running All Services
```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Individual Services
- **Frontend**: http://localhost:8000
- **API Gateway**: http://localhost:3000
- **AI Integration**: http://localhost:3001

### Health Checks
All services include health checks:
- Frontend: `http://localhost:8000`
- API Gateway: `http://localhost:3000/health`
- AI Integration: `http://localhost:3001/health`

### Development Commands
```bash
# Rebuild specific service
docker-compose build api-gateway

# Restart specific service
docker-compose restart ai-integration

# View service logs
docker-compose logs frontend
docker-compose logs api-gateway
docker-compose logs ai-integration
```

### Service Dependencies
- Frontend depends on API Gateway
- API Gateway depends on AI Integration
- All services communicate via internal network
