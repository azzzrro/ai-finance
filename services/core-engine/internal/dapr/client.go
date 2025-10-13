package dapr

import (
	"context"
	"encoding/json"
	"fmt"
	"time"

	dapr "github.com/dapr/go-sdk/client"

	"ai-finance/core-engine/internal/ai"
)

// DaprClient handles communication with Dapr sidecar using the official SDK
type DaprClient struct {
	client             dapr.Client
	aiIntegrationAppID string
}

// NewDaprClient creates a new Dapr client using the official SDK
func NewDaprClient(aiIntegrationAppID string) (*DaprClient, error) {
	// Configure client to connect to the correct Dapr sidecar gRPC port (50002 for core-engine)
	client, err := dapr.NewClientWithPort("50002")
	if err != nil {
		return nil, fmt.Errorf("failed to create Dapr client: %w", err)
	}

	return &DaprClient{
		client:             client,
		aiIntegrationAppID: aiIntegrationAppID,
	}, nil
}

// CallAIService calls the AI integration service via Dapr service invocation
func (d *DaprClient) CallAIService(modelName, prompt string) (string, error) {
	ctx, cancel := context.WithTimeout(context.Background(), 120*time.Second) // Increased to 2 minutes
	defer cancel()

	request := ai.AISuggestionRequest{
		ModelName: modelName,
		Prompt:    prompt,
	}

	// Marshal request to JSON
	requestData, err := json.Marshal(request)
	if err != nil {
		return "", fmt.Errorf("failed to marshal request: %w", err)
	}

	// Invoke the AI integration service
	result, err := d.client.InvokeMethodWithContent(ctx, d.aiIntegrationAppID, "analyze", "post", &dapr.DataContent{
		ContentType: "application/json",
		Data:        requestData,
	})
	if err != nil {
		return "", fmt.Errorf("failed to invoke AI service: %w", err)
	}

	var response ai.AISuggestionResponse
	if err := json.Unmarshal(result, &response); err != nil {
		return "", fmt.Errorf("failed to decode AI service response: %w", err)
	}

	if response.Error != "" {
		return "", fmt.Errorf("AI service returned error: %s", response.Error)
	}

	return response.Suggestion, nil
}

// Close closes the Dapr client
func (d *DaprClient) Close() {
	d.client.Close()
}
