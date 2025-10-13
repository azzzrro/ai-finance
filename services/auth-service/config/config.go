package config

import "os"

// Config holds application configuration
type Config struct {
	Port        string
	ServiceName string
	APIKey      string
	APISecret   string
}

// NewConfig creates a new configuration
func NewConfig() *Config {
	return &Config{
		Port:        getEnv("PORT", "3002"),
		ServiceName: getEnv("SERVICE_NAME", "auth-service"),
		APIKey:      getEnv("KITE_API_KEY", ""),
		APISecret:   getEnv("KITE_API_SECRET", ""),
	}
}

// getEnv gets an environment variable or returns a default value
func getEnv(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}
