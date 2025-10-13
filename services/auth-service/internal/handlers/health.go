package handlers

import (
	"net/http"

	"ai-finance/auth-service/config"

	"github.com/gin-gonic/gin"
)

// HealthHandler handles health check requests
func HealthHandler(c *gin.Context, cfg *config.Config) {
	c.JSON(http.StatusOK, gin.H{
		"status":  "healthy",
		"service": cfg.ServiceName,
	})
}
