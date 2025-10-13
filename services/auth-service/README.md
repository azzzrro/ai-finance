# Auth Service

Go service for handling authentication callbacks, specifically for Zerodha Kite Connect API integration.

## Features

- `/auth/callback` endpoint for handling Kite Connect authentication callbacks
- SHA256 checksum generation for API requests
- Proxy requests to Kite Connect API
- Health check endpoint

## Environment Variables

- `PORT`: Service port (default: 3002)
- `SERVICE_NAME`: Service name (default: auth-service)
- `KITE_API_KEY`: Kite Connect API key (required)
- `KITE_API_SECRET`: Kite Connect API secret (required)

## API Endpoints

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "service": "auth-service"
}
```

### GET /auth/callback?request_token=<token>
Handles authentication callback from Kite Connect.

**Parameters:**
- `request_token`: Request token from Kite Connect authentication flow

**Response:**
Returns the JSON response from Kite Connect API containing user authentication data.

## Development

1. Set environment variables:
```bash
export KITE_API_KEY=your_api_key
export KITE_API_SECRET=your_api_secret
```

2. Run the service:
```bash
go run cmd/server/main.go
```

## Docker

Build and run with Docker Compose (see root docker-compose.yml).
