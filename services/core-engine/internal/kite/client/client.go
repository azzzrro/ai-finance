package client

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"time"

	"ai-finance/core-engine/internal/kite/types"
)

// KiteClient handles HTTP API calls to Kite Connect
type KiteClient struct {
	apiKey      string
	accessToken string
	httpClient  *http.Client
}

// NewKiteClient creates a new Kite API HTTP client
func NewKiteClient(config types.KiteConfig) *KiteClient {
	return &KiteClient{
		apiKey:      config.APIKey,
		accessToken: config.AccessToken,
		httpClient: &http.Client{
			Timeout: config.Timeout,
		},
	}
}

// FetchHistoricalData fetches historical data from Kite API
func (k *KiteClient) FetchHistoricalData(instrumentToken, interval, from, to string) ([]types.Candle, error) {
	baseURL := fmt.Sprintf("https://api.kite.trade/instruments/historical/%s/%s", instrumentToken, interval)

	// Properly encode query parameters
	params := url.Values{}
	params.Add("from", from)
	params.Add("to", to)

	fullURL := baseURL + "?" + params.Encode()

	req, err := http.NewRequest("GET", fullURL, nil)
	if err != nil {
		return nil, fmt.Errorf("failed to create request: %w", err)
	}

	req.Header.Set("X-Kite-Version", "3")
	req.Header.Set("Authorization", fmt.Sprintf("token %s:%s", k.apiKey, k.accessToken))

	resp, err := k.httpClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("failed to make request: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("kite API error: %d - %s", resp.StatusCode, string(body))
	}

	var data types.HistoricalData
	if err := json.NewDecoder(resp.Body).Decode(&data); err != nil {
		return nil, fmt.Errorf("failed to decode response: %w", err)
	}

	if data.Status != "success" {
		return nil, fmt.Errorf("kite API returned non-success status: %s", data.Status)
	}

	return data.Data.Candles, nil
}

// FormatDateForKiteAPI formats a time.Time to Kite API date format
func FormatDateForKiteAPI(t time.Time) string {
	return t.Format("2006-01-02 15:04:05")
}
