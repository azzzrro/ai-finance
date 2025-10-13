package scalping

import (
	"encoding/json"
	"net/http"
	"time"

	"ai-finance/core-engine/config"
	"ai-finance/core-engine/internal/ai"
	"ai-finance/core-engine/internal/dapr"
	"ai-finance/core-engine/internal/kite"
	"ai-finance/core-engine/internal/kite/service"
	"ai-finance/core-engine/internal/kite/types"

	"github.com/gin-gonic/gin"
)

// ScalpingRequest represents the request for NSE scalping analysis
type ScalpingRequest struct {
	StockSymbol    string `json:"stock_symbol" binding:"required"`
	ModelName      string `json:"model_name" binding:"required"`
	SessionSegment string `json:"session_segment" binding:"required"` // "OPEN" | "MIDDAY" | "REGULAR" | "AUTO"

	// Capital & Risk Parameters
	CapitalTotal         float64 `json:"capital_total" binding:"required"`          // TotalCapital (₹)
	RiskPerTradePct      float64 `json:"risk_per_trade_pct" binding:"required"`     // RiskPerTradePct (0.0–1.0)
	MaxDailyLoss         float64 `json:"max_daily_loss" binding:"required"`         // MaxDailyLoss (₹)
	BrokeragePerTrade    float64 `json:"brokerage_per_trade" binding:"required"`    // BrokeragePerTrade (₹)
	SlippagePerShare     float64 `json:"slippage_per_share" binding:"required"`     // SlippagePerShare (₹)
	LotSize              int     `json:"lot_size" binding:"required"`               // LotSize (if F&O else 1)
	PointValue           float64 `json:"point_value" binding:"required"`            // PointValue (₹ per point; equities=1, futures=lot point value)
	SpreadToleranceTicks int     `json:"spread_tolerance_ticks" binding:"required"` // SpreadToleranceTicks
	StepQty              *int    `json:"step_qty,omitempty"`                        // StepQty (optional)
}

// ScalpingResponse represents the response from scalping analysis
type ScalpingResponse struct {
	StockSymbol string      `json:"stock_symbol"`
	Suggestion  interface{} `json:"suggestion"` // Can be string or parsed JSON
	Error       string      `json:"error,omitempty"`
}

// AnalyzeScalpingHandler handles the scalping analysis request
func AnalyzeScalpingHandler(c *gin.Context, cfg *config.Config) {
	var req ScalpingRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, ScalpingResponse{
			Error: "Invalid request: " + err.Error(),
		})
		return
	}

	// Get instrument token for the stock symbol
	instrumentToken, exists := kite.GetInstrumentToken(req.StockSymbol)
	if !exists {
		c.JSON(http.StatusBadRequest, ScalpingResponse{
			StockSymbol: req.StockSymbol,
			Error:       "Stock symbol not found in instrument mapping",
		})
		return
	}

	// Initialize Kite service with proper configuration
	kiteConfig := types.KiteConfig{
		APIKey:      cfg.KiteAPIKey,
		AccessToken: cfg.KiteAccessToken,
		Timeout:     30 * time.Second,
	}
	kiteService := service.NewKiteService(kiteConfig)

	// Create a channel to handle the timeout
	dataChan := make(chan *types.ScalpingData, 1)
	errChan := make(chan error, 1)

	go func() {
		data, err := kiteService.GetScalpingData(instrumentToken)
		if err != nil {
			errChan <- err
		} else {
			dataChan <- data
		}
	}()

	// Wait for result with timeout
	var scalpingData *types.ScalpingData
	select {
	case scalpingData = <-dataChan:
	case err := <-errChan:
		c.JSON(http.StatusInternalServerError, ScalpingResponse{
			StockSymbol: req.StockSymbol,
			Error:       "Failed to fetch market data: " + err.Error(),
		})
		return
	case <-time.After(125 * time.Second): // 125 second timeout (longer than the 120s Dapr timeout)
		c.JSON(http.StatusInternalServerError, ScalpingResponse{
			StockSymbol: req.StockSymbol,
			Error:       "Timeout fetching market data (125s)",
		})
		return
	}

	// Check if we have data
	if len(scalpingData.ImmediateAction) == 0 {
		c.JSON(http.StatusInternalServerError, ScalpingResponse{
			StockSymbol: req.StockSymbol,
			Error:       "Could not fetch market data",
		})
		return
	}

	// Build the NSE scalping request
	nseRequest := &ai.NSEScalpingRequest{
		StockSymbol:          req.StockSymbol,
		SessionSegment:       req.SessionSegment,
		CapitalTotal:         req.CapitalTotal,
		RiskPerTradePct:      req.RiskPerTradePct,
		MaxDailyLoss:         req.MaxDailyLoss,
		BrokeragePerTrade:    req.BrokeragePerTrade,
		SlippagePerShare:     req.SlippagePerShare,
		LotSize:              req.LotSize,
		PointValue:           req.PointValue,
		SpreadToleranceTicks: req.SpreadToleranceTicks,
		StepQty:              req.StepQty,
		ScalpingData:         scalpingData,
	}

	// Build the prompt
	prompt, err := ai.BuildNSEScalpingPrompt(nseRequest)
	if err != nil {
		c.JSON(http.StatusInternalServerError, ScalpingResponse{
			StockSymbol: req.StockSymbol,
			Error:       "Failed to build analysis prompt: " + err.Error(),
		})
		return
	}

	// Initialize Dapr client
	daprClient, err := dapr.NewDaprClient(cfg.AIIntegrationAppID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, ScalpingResponse{
			StockSymbol: req.StockSymbol,
			Error:       "Failed to initialize Dapr client: " + err.Error(),
		})
		return
	}
	defer daprClient.Close()

	// Call AI service
	suggestion, err := daprClient.CallAIService(req.ModelName, prompt)
	if err != nil {
		c.JSON(http.StatusInternalServerError, ScalpingResponse{
			StockSymbol: req.StockSymbol,
			Error:       "Failed to get AI analysis: " + err.Error(),
		})
		return
	}

	// Try to parse the suggestion as JSON, otherwise keep as string
	var parsedSuggestion interface{}
	if err := json.Unmarshal([]byte(suggestion), &parsedSuggestion); err != nil {
		// If not valid JSON, keep as string
		parsedSuggestion = suggestion
	}

	c.JSON(http.StatusOK, ScalpingResponse{
		StockSymbol: req.StockSymbol,
		Suggestion:  parsedSuggestion,
	})
}
