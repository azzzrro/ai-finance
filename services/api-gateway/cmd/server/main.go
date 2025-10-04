package main

import (
	"fmt"
	"log"

	"ai-finance/api-gateway/config"
	"ai-finance/api-gateway/internal/app"
)

func main() {
	// Initialize config
	cfg := config.NewConfig()

	// Initialize app with dependency injection
	application := app.NewApp(cfg)

	// Start server
	fmt.Printf("%s Service starting on port %s\n", cfg.ServiceName, cfg.Port)
	if err := application.Run(); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
