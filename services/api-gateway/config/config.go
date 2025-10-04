package config

// Config holds application configuration
type Config struct {
	Port        string
	ServiceName string
	AIIntegrationURL string
}

// NewConfig creates a new configuration
func NewConfig() *Config {
	return &Config{
		Port:        "3000",
		ServiceName: "api-gateway",

		// Default backend service URLs - these can be overridden via environment variables
		AIIntegrationURL: "http://ai-integration:3001",
	}
}
