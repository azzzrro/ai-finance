package routes

import (
	"ai-finance/auth-service/config"
	"ai-finance/auth-service/internal/handlers"

	"github.com/gin-gonic/gin"
)

// SetupAuthRoutes configures authentication routes
func SetupAuthRoutes(router *gin.Engine, cfg *config.Config) {
	// Health check route
	router.GET("/health", func(c *gin.Context) {
		handlers.HealthHandler(c, cfg)
	})

	// Auth callback route
	router.GET("/auth/callback", func(c *gin.Context) {
		handlers.AuthCallbackHandler(c, cfg)
	})
}
