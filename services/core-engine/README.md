# Core Engine Service

Go service that orchestrates high-frequency scalping analysis for Indian stocks using Kite Connect API and AI models.

## Prerequisites

- Dapr runtime installed and running
- Dapr placement service running on port 50005
- AI Integration service running with Dapr sidecar (app-id: ai-integration)

## Features

- Fetches multi-timeframe market data from Kite Connect API
- Builds comprehensive scalping analysis prompts
- Integrates with AI models via Dapr service invocation for market predictions
- Uses official Dapr Go SDK for reliable inter-service communication
- Supports multiple stock symbols with instrument token mapping

## Environment Variables

- `PORT`: Service port (default: 3003)
- `SERVICE_NAME`: Service name (default: core-engine)
- `KITE_API_KEY`: Kite Connect API key (required)
- `KITE_ACCESS_TOKEN`: Kite Connect access token (required)
- `AI_INTEGRATION_APP_ID`: Dapr app ID for AI integration service (default: ai-integration)

## API Endpoints

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "service": "core-engine"
}
```

### GET /health/dapr
Dapr connectivity health check endpoint. Tests if Dapr sidecar communication with AI integration service is working.

**Response (Dapr Working):**
```json
{
  "status": "healthy",
  "service": "core-engine",
  "dapr_working": true,
  "ai_integration_status": {
    "status": "reachable",
    "service": "ai-integration"
  }
}
```

**Response (Dapr Not Working):**
```json
{
  "status": "checking",
  "service": "core-engine",
  "dapr_working": false,
  "error": "Dapr connectivity failed: connection refused"
}
```

**Note:** This endpoint tests actual Dapr service-to-service communication. Use it to verify that:
- Dapr sidecar is running alongside the service
- Service discovery is working
- Inter-service communication is functional

### POST /analyze/scalping
Analyzes scalping opportunities for a given stock.

**Request:**
```json
{
  "stock_symbol": "TATASTEEL",
  "model_name": "gemini-2.5-pro"
}
```

**Response:**
```json
{
  "stock_symbol": "TATASTEEL",
  "suggestion": "...AI analysis result...",
  "error": "optional error message"
}
```

## Supported Stocks

Currently supports the following NSE stocks:
- ASIANPAINT
- BAJFINANCE
- HDFCLIFE
- BPCL
- TATASTEEL
- RELIANCE
- INFY
- TCS

## Data Flow

1. Receives stock symbol and AI model preference
2. Maps stock symbol to Kite instrument token
3. Fetches historical data for 3 timeframes:
   - Daily context (last 3 trading days)
   - Intraday trend (15-minute intervals)
   - Immediate action (1-minute intervals)
4. Builds comprehensive analysis prompt
5. Calls AI integration service via Dapr
6. Returns scalping recommendations

## Development

1. Set environment variables:
```bash
export KITE_API_KEY=your_kite_api_key
export KITE_ACCESS_TOKEN=your_kite_access_token
```

2. Run the service:
```bash
go run cmd/server/main.go
```

## Docker

Build and run with Docker Compose (see root docker-compose.yml).
