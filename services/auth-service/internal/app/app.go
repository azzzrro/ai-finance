package app

import (
	"ai-finance/auth-service/config"
	"ai-finance/auth-service/internal/routes"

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
	// Auth routes (includes health check)
	routes.SetupAuthRoutes(a.router, a.config)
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
