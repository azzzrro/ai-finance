package config

import "os"

// Config holds application configuration
type Config struct {
	Port               string
	ServiceName        string
	KiteAPIKey         string
	KiteAccessToken    string
	AIIntegrationAppID string
}

// NewConfig creates a new configuration
func NewConfig() *Config {
	return &Config{
		Port:               getEnv("PORT", "3003"),
		ServiceName:        getEnv("SERVICE_NAME", "core-engine"),
		KiteAPIKey:         getEnv("KITE_API_KEY", ""),
		KiteAccessToken:    getEnv("KITE_ACCESS_TOKEN", ""),
		AIIntegrationAppID: getEnv("AI_INTEGRATION_APP_ID", "ai-integration"),
	}
}

// getEnv gets an environment variable or returns a default value
func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}
