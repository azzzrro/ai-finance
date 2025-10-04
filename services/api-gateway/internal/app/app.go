package app

import (
	"net/http"

	"ai-finance/api-gateway/config"
	"ai-finance/api-gateway/internal/routes"

	"github.com/gin-gonic/gin"
)

// App holds application dependencies
type App struct {
	config *config.Config
	router *gin.Engine
}

// NewApp creates a new application with dependency injection
func NewApp(cfg *config.Config) *App {
	router := gin.Default()

	app := &App{
		config: cfg,
		router: router,
	}

	app.setupRoutes()

	return app
}

// setupRoutes configures all routes
func (a *App) setupRoutes() {
	// Health check endpoint - keep this simple and fast
	a.router.GET("/health", a.healthHandler)

	// API Gateway routes - tunnel requests to backend services
	routes.SetupAPIRoutes(a.router, a.config)
}

// healthHandler handles health check requests
func (a *App) healthHandler(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"status":  "healthy",
		"service": a.config.ServiceName,
	})
}

// Run starts the application server
func (a *App) Run() error {
	addr := ":" + a.config.Port
	return a.router.Run(addr)
}

// Router returns the gin router for testing
func (a *App) Router() *gin.Engine {
	return a.router
}
