package routes

import (
	"ai-finance/api-gateway/config"
	"ai-finance/api-gateway/internal/proxy"

	"github.com/gin-gonic/gin"
)

// SetupAPIRoutes configures API routing to backend services
func SetupAPIRoutes(router *gin.Engine, cfg *config.Config) {
	// Create proxy handlers for each service (direct paths, no /api prefix)
	setupServiceProxies(router, cfg)
}

// setupServiceProxies creates proxy routes for each backend service
func setupServiceProxies(router *gin.Engine, cfg *config.Config) {
	// Tunnel /ai-integration requests to the AI Integration service (port 3001)
	// This allows frontend to call localhost:3000/ai-integration and it routes to localhost:3001
	aiIntegrationProxy, err := proxy.NewProxyHandler(cfg.AIIntegrationURL)
	if err != nil {
		// If we can't create the proxy, add an error handler
		router.Any("/ai-integration/*path", func(c *gin.Context) {
			c.JSON(500, gin.H{"error": "AI Integration proxy unavailable"})
		})
	} else {
		router.Any("/ai-integration/*path", aiIntegrationProxy.HandleRequest)
	}

	// Future: Add more service tunnels here
	// userServiceProxy, err := proxy.NewProxyHandler(cfg.UserServiceURL)
	// if err == nil {
	//     router.Any("/user-service/*path", userServiceProxy.HandleRequest)
	// }
}
