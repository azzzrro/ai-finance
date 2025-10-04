# API Gateway Service

Go-based microservice acting as the main API gateway for the AI Finance application.

## How to Run

### Prerequisites
- Go 1.21+
- Git

### Installation
```bash
# Install dependencies
go mod tidy
```

### Running the Service
```bash
# From the api-gateway directory
go run cmd/server/main.go

# Or build and run
go build -o bin/server cmd/server/main.go
./bin/server
```

The service will start on port 3000 with health endpoint at `http://localhost:3000/health`

## How to Add New Features

### 1. Add New Routes
Edit `internal/app/app.go` and add routes in the `setupRoutes()` method:

```go
func (a *App) setupRoutes() {
    a.router.GET("/health", a.healthHandler)
    
    // Add your new routes here
    api := a.router.Group("/api")
    api.POST("/your-endpoint", a.yourHandler)
}

func (a *App) yourHandler(c *gin.Context) {
    c.JSON(http.StatusOK, gin.H{
        "message": "Your response",
    })
}
```

### 2. Add New Dependencies
Edit `internal/app/app.go` to add new services to the App struct:

```go
type App struct {
    config *config.Config
    router *gin.Engine
    // Add your dependencies here
    database *sql.DB
    externalClient *http.Client
}
```

### 3. Add Configuration Options
Edit `config/config.go` to add new config fields:

```go
type Config struct {
    Port string
    ServiceName string
    // Add your config options here
    DatabaseURL string
    APIKey string
}

func NewConfig() *Config {
    return &Config{
        Port: "3000",
        ServiceName: "api-gateway",
        // Add your default values here
        DatabaseURL: "sqlite://app.db",
        APIKey: "",
    }
}
```

### 4. Project Structure
```
api-gateway/
├── config/              # Configuration management
├── internal/
│   └── app/            # Main application logic and routes
└── cmd/
    └── server/         # Entry point and server bootstrap
```

Each module follows dependency injection pattern for testability and maintainability.
