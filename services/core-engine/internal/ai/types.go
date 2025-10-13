package ai

// AISuggestionRequest represents the request to AI integration service
type AISuggestionRequest struct {
	ModelName string `json:"model_name"`
	Prompt    string `json:"prompt"`
}

// AISuggestionResponse represents the response from AI integration service
type AISuggestionResponse struct {
	Suggestion string `json:"suggestion"`
	Error      string `json:"error,omitempty"`
}
