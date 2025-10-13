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

## API Endpoints

### Auth Service (Port 3002)

#### Health Check
```bash
curl -X GET "http://localhost:3002/health"
```

**Response:**
```json
{
  "status": "healthy",
  "service": "auth-service"
}
```

#### Auth Callback
```bash
curl -X GET "http://localhost:3002/auth/callback?request_token=YOUR_REQUEST_TOKEN&status=success"
```

**Response (Success):**
```json
{
  "access_token": "ACCESS_TOKEN_HERE",
  "user_id": "USER_ID_HERE",
  "user_name": "USER_NAME_HERE",
  "user_shortname": "USER_SHORTNAME_HERE",
  "broker": "ZERODHA",
  "user_type": "individual",
  "email": "user@example.com",
  "user_id": "USER_ID_HERE",
  "login_time": "2023-10-13 10:30:00"
}
```

### Core Engine (Port 3003)

#### Health Check
```bash
curl -X GET "http://localhost:3003/health"
```

**Response:**
```json
{
  "status": "healthy",
  "service": "core-engine"
}
```

#### Scalping Analysis
```bash
curl -X POST "http://localhost:3003/analyze/scalping" \
  -H "Content-Type: application/json" \
  -d '{
    "stock_symbol": "RELIANCE",
    "model_name": "gemini",
    "session_segment": "REGULAR",
    "capital_total": 100000,
    "risk_per_trade_pct": 0.02,
    "max_daily_loss": 2000,
    "brokerage_per_trade": 20,
    "slippage_per_share": 0.05,
    "lot_size": 1,
    "point_value": 1,
    "spread_tolerance_ticks": 5,
    "step_qty": 1
  }'
```

**Response (Success):**
```json
{
    "stock_symbol": "RELIANCE",
    "suggestion": [
        {
            "Analysis & Reasoning": "The stock is in a clear intraday downtrend on the 15-minute chart, trading below the previous day's low. Recent 1-minute price action shows a rejection from the 1373.00 resistance level, confirming seller strength. A breakdown below immediate support around 1371.00 would signal a continuation of the downtrend towards the day's low.",
            "Brokerage & Slippage (₹)": "78.80",
            "Capital Allocated (₹)": "1612060.80",
            "Confidence": "Medium",
            "Entry Price": "1370.80",
            "Expected Profit (₹)": "4000.00",
            "Invalidation Criteria": "Price reclaiming and holding above the 1372.50 stop loss, or a strong volume push back above the entry level.",
            "Key Levels": {
                "Resistance": [
                    "1373.00",
                    "1375.40"
                ],
                "Support": [
                    "1370.00",
                    "1367.80"
                ]
            },
            "Market Condition": "Downtrending",
            "Max Loss (₹)": "2000.00",
            "Net Expected Profit (₹)": "3921.20",
            "Per-Trade Risk (₹)": "2000.00",
            "Position Size (Qty)": "1176",
            "Relevant News (Optional)": "-",
            "Risk-Reward Ratio": "1:2",
            "Session": "Regular",
            "Setup Type": "Pullback & Trend Continuation",
            "Signal": "SHORT",
            "Start Time": "13:07 IST",
            "Stop Loss": "1372.50",
            "Target Price": "1367.40"
        },
        {
            "Analysis & Reasoning": "The stock is in a clear intraday downtrend on the 15-minute chart, trading below the previous day's low. If momentum accelerates on the breakdown below the day's low, a further extension is possible. This 1:3 scenario targets that potential momentum continuation.",
            "Brokerage & Slippage (₹)": "78.80",
            "Capital Allocated (₹)": "1612060.80",
            "Confidence": "Medium",
            "Entry Price": "1370.80",
            "Expected Profit (₹)": "4000.00",
            "Invalidation Criteria": "Price reclaiming and holding above the 1372.50 stop loss, or a strong volume push back above the entry level.",
            "Key Levels": {
                "Resistance": [
                    "1373.00",
                    "1375.40"
                ],
                "Support": [
                    "1370.00",
                    "1367.80"
                ]
            },
            "Market Condition": "Downtrending",
            "Max Loss (₹)": "2000.00",
            "Net Expected Profit (₹)": "3921.20",
            "Per-Trade Risk (₹)": "2000.00",
            "Position Size (Qty)": "1176",
            "Relevant News (Optional)": "-",
            "Risk-Reward Ratio": "1:2",
            "Session": "Regular",
            "Setup Type": "Pullback & Trend Continuation",
            "Signal": "SHORT",
            "Start Time": "13:07 IST",
            "Stop Loss": "1372.50",
            "Target Price": "1365.70"
        }
    ]
}
```

**Response (Error):**
```json
{
    "stock_symbol": "INVALID",
    "error": "Stock symbol not found in instrument mapping"
}
```
