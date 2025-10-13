package handlers

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"net/url"

	"ai-finance/auth-service/config"

	"github.com/gin-gonic/gin"
)

// AuthCallbackHandler handles the /auth/callback route
func AuthCallbackHandler(c *gin.Context, cfg *config.Config) {
	// Get request token from query parameters
	requestToken := c.Query("request_token")
	if requestToken == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "request_token is required",
		})
		return
	}

	// Check if API credentials are configured
	if cfg.APIKey == "" || cfg.APISecret == "" {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "API credentials not configured",
		})
		return
	}

	// Create checksum hash: SHA256(API_KEY + REQUEST_TOKEN + API_SECRET)
	input := fmt.Sprintf("%s%s%s", cfg.APIKey, requestToken, cfg.APISecret)
	hash := sha256.Sum256([]byte(input))
	checksum := hex.EncodeToString(hash[:])

	// Prepare form data for Kite API
	data := url.Values{}
	data.Set("api_key", cfg.APIKey)
	data.Set("request_token", requestToken)
	data.Set("checksum", checksum)

	// Make POST request to Kite API
	kiteURL := "https://api.kite.trade/session/token"
	resp, err := http.PostForm(kiteURL, data)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to call Kite API",
			"details": err.Error(),
		})
		return
	}
	defer resp.Body.Close()

	// Read response body
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error":   "Failed to read response from Kite API",
			"details": err.Error(),
		})
		return
	}

	// Check if the response status is not successful
	if resp.StatusCode != http.StatusOK {
		c.JSON(http.StatusBadGateway, gin.H{
			"error":       "Kite API returned error",
			"status_code": resp.StatusCode,
			"response":    string(body),
		})
		return
	}

	// Set content type and return the JSON response directly
	c.Header("Content-Type", "application/json")
	c.Data(http.StatusOK, "application/json", body)
}
