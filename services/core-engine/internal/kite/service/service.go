package service

import (
	"fmt"
	"time"

	"ai-finance/core-engine/internal/kite/client"
	"ai-finance/core-engine/internal/kite/types"
)

// KiteService provides high-level business logic for Kite operations
type KiteService struct {
	client *client.KiteClient
}

// NewKiteService creates a new Kite service
func NewKiteService(config types.KiteConfig) *KiteService {
	return &KiteService{
		client: client.NewKiteClient(config),
	}
}

// GetScalpingData fetches all required data for scalping analysis
func (s *KiteService) GetScalpingData(instrumentToken string) (*types.ScalpingData, error) {
	now := time.Now()

	// Define time ranges for different data requirements
	timeRanges := s.calculateTimeRanges(now)

	// Fetch all data concurrently
	dailyChan := make(chan []types.Candle, 1)
	intradayChan := make(chan []types.Candle, 1)
	immediateChan := make(chan []types.Candle, 1)
	errorChan := make(chan error, 3)

	// Launch concurrent data fetching
	go s.fetchDailyData(dailyChan, errorChan, instrumentToken, timeRanges)
	go s.fetchIntradayData(intradayChan, errorChan, instrumentToken, timeRanges)
	go s.fetchImmediateData(immediateChan, errorChan, instrumentToken, timeRanges)

	// Collect results and handle errors
	result, err := s.collectResults(dailyChan, intradayChan, immediateChan, errorChan)
	if err != nil {
		return nil, err
	}

	return result, nil
}

// calculateTimeRanges calculates the time ranges needed for scalping data
func (s *KiteService) calculateTimeRanges(now time.Time) map[string]time.Time {
	return map[string]time.Time{
		"now":           now,
		"fromDaily":     now.AddDate(0, 0, -3),                                                      // Last 3 calendar days
		"fromIntraday":  time.Date(now.Year(), now.Month(), now.Day(), 9, 15, 0, 0, now.Location()), // Market open
		"toIntraday":    now.Add(-time.Hour),                                                        // One hour ago
		"fromImmediate": now.Add(-time.Hour),                                                        // One hour ago
	}
}

// fetchDailyData fetches daily context data
func (s *KiteService) fetchDailyData(ch chan<- []types.Candle, errCh chan<- error, instrumentToken string, ranges map[string]time.Time) {
	candles, err := s.client.FetchHistoricalData(
		instrumentToken,
		"day",
		client.FormatDateForKiteAPI(ranges["fromDaily"]),
		client.FormatDateForKiteAPI(ranges["now"]),
	)
	if err != nil {
		errCh <- fmt.Errorf("daily data fetch error: %w", err)
		return
	}

	// Take only last 3 trading days
	if len(candles) > 3 {
		candles = candles[len(candles)-3:]
	}
	ch <- candles
}

// fetchIntradayData fetches 15-minute intraday trend data
func (s *KiteService) fetchIntradayData(ch chan<- []types.Candle, errCh chan<- error, instrumentToken string, ranges map[string]time.Time) {
	candles, err := s.client.FetchHistoricalData(
		instrumentToken,
		"15minute",
		client.FormatDateForKiteAPI(ranges["fromIntraday"]),
		client.FormatDateForKiteAPI(ranges["toIntraday"]),
	)
	if err != nil {
		errCh <- fmt.Errorf("intraday data fetch error: %w", err)
		return
	}
	ch <- candles
}

// fetchImmediateData fetches 1-minute immediate action data
func (s *KiteService) fetchImmediateData(ch chan<- []types.Candle, errCh chan<- error, instrumentToken string, ranges map[string]time.Time) {
	candles, err := s.client.FetchHistoricalData(
		instrumentToken,
		"minute",
		client.FormatDateForKiteAPI(ranges["fromImmediate"]),
		client.FormatDateForKiteAPI(ranges["now"]),
	)
	if err != nil {
		errCh <- fmt.Errorf("immediate data fetch error: %w", err)
		return
	}
	ch <- candles
}

// collectResults waits for all concurrent operations and collects results
func (s *KiteService) collectResults(dailyCh, intradayCh, immediateCh <-chan []types.Candle, errCh <-chan error) (*types.ScalpingData, error) {
	// Use a timeout for the entire operation
	timeout := time.After(30 * time.Second)
	var dailyContext, intradayTrend, immediateAction []types.Candle
	collected := 0

	for collected < 3 {
		select {
		case err := <-errCh:
			return nil, err
		case dailyContext = <-dailyCh:
			collected++
		case intradayTrend = <-intradayCh:
			collected++
		case immediateAction = <-immediateCh:
			collected++
		case <-timeout:
			return nil, fmt.Errorf("timeout waiting for data collection after 30 seconds")
		}
	}

	return &types.ScalpingData{
		DailyContext:    dailyContext,
		IntradayTrend:   intradayTrend,
		ImmediateAction: immediateAction,
	}, nil
}
