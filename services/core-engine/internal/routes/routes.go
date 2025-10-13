package routes

import (
	"ai-finance/core-engine/config"
	"ai-finance/core-engine/internal/handlers/dapr"
	"ai-finance/core-engine/internal/handlers/health"
	"ai-finance/core-engine/internal/handlers/scalping"

	"github.com/gin-gonic/gin"
)

// SetupCoreRoutes configures core engine routes
func SetupCoreRoutes(router *gin.Engine, cfg *config.Config) {
	// Health check route
	router.GET("/health", func(c *gin.Context) {
		health.HealthHandler(c, cfg)
	})

	// Dapr health check route
	router.GET("/health/dapr", func(c *gin.Context) {
		dapr.DaprHealthHandler(c, cfg)
	})

	// Scalping analysis route
	router.POST("/analyze/scalping", func(c *gin.Context) {
		scalping.AnalyzeScalpingHandler(c, cfg)
	})
}
