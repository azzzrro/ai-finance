package dapr

import (
	"net/http"
	"strings"

	"ai-finance/core-engine/config"
	"ai-finance/core-engine/internal/dapr"

	"github.com/gin-gonic/gin"
)

// DaprHealthResponse represents the response from Dapr health check
type DaprHealthResponse struct {
	Status         string `json:"status"`
	Service        string `json:"service"`
	DaprWorking    bool   `json:"dapr_working"`
	Error          string `json:"error,omitempty"`
	AIIntegrationStatus *AIIntegrationHealth `json:"ai_integration_status,omitempty"`
}

// AIIntegrationHealth represents the health response from AI integration service
type AIIntegrationHealth struct {
	Status  string `json:"status"`
	Service string `json:"service"`
}

// DaprHealthHandler handles Dapr connectivity health check
func DaprHealthHandler(c *gin.Context, cfg *config.Config) {
	response := DaprHealthResponse{
		Status:      "checking",
		Service:     cfg.ServiceName,
		DaprWorking: false,
	}

	// Try to create Dapr client
	daprClient, err := dapr.NewDaprClient(cfg.AIIntegrationAppID)
	if err != nil {
		response.Error = "Failed to initialize Dapr client: " + err.Error()
		c.JSON(http.StatusInternalServerError, response)
		return
	}
	defer daprClient.Close()

	// Try to call AI integration health endpoint via Dapr
	// Call the analyze endpoint (which should fail gracefully but test connectivity)
	_, err = daprClient.CallAIService("test", "test")
	if err != nil {
		// If the call fails, it might be due to invalid parameters, but Dapr connectivity should work
		// Check if it's a connectivity issue vs parameter issue
		if isConnectivityError(err) {
			response.Error = "Dapr connectivity failed: " + err.Error()
			c.JSON(http.StatusInternalServerError, response)
			return
		}
		// If it's a parameter error, Dapr is working
		response.DaprWorking = true
		response.Status = "healthy"
		response.AIIntegrationStatus = &AIIntegrationHealth{
			Status:  "reachable",
			Service: "ai-integration",
		}
		c.JSON(http.StatusOK, response)
		return
	}

	// If call succeeded (unlikely with test data), Dapr is definitely working
	response.DaprWorking = true
	response.Status = "healthy"
	response.AIIntegrationStatus = &AIIntegrationHealth{
		Status:  "responding",
		Service: "ai-integration",
	}
	c.JSON(http.StatusOK, response)
}

// isConnectivityError checks if the error is related to Dapr connectivity
func isConnectivityError(err error) bool {
	errorMsg := strings.ToLower(err.Error())
	// Check for common Dapr connectivity error patterns
	connectivityErrors := []string{
		"connection refused",
		"no such host",
		"timeout",
		"network",
		"unreachable",
		"sidecar",
		"placement",
	}

	for _, pattern := range connectivityErrors {
		if strings.Contains(errorMsg, pattern) {
			return true
		}
	}
	return false
}
