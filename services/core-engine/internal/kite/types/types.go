package types

import "time"

// Candle represents a single candlestick data point
type Candle []interface{}

// HistoricalData represents the response from Kite historical API
type HistoricalData struct {
	Status string   `json:"status"`
	Data   DataBody `json:"data"`
}

type DataBody struct {
	Candles []Candle `json:"candles"`
}

// ScalpingData holds all the data needed for scalping analysis
type ScalpingData struct {
	DailyContext    []Candle `json:"dailyContext"`
	IntradayTrend   []Candle `json:"intradayTrend"`
	ImmediateAction []Candle `json:"immediateAction"`
}

// KiteConfig holds configuration for Kite API client
type KiteConfig struct {
	APIKey      string
	AccessToken string
	Timeout     time.Duration
}

// Instrument represents a trading instrument
type Instrument struct {
	InstrumentToken string  `json:"instrument_token"`
	ExchangeToken   string  `json:"exchange_token"`
	TradingSymbol   string  `json:"tradingsymbol"`
	Name            string  `json:"name"`
	LastPrice       float64 `json:"last_price"`
	Expiry          string  `json:"expiry"`
	Strike          float64 `json:"strike"`
	TickSize        float64 `json:"tick_size"`
	LotSize         int     `json:"lot_size"`
	InstrumentType  string  `json:"instrument_type"`
	Segment         string  `json:"segment"`
	Exchange        string  `json:"exchange"`
}
