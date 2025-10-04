package proxy

import (
	"fmt"
	"net/http"
	"net/http/httputil"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

// ProxyHandler handles reverse proxy routing to backend services
type ProxyHandler struct {
	targetURL string
	proxy     *httputil.ReverseProxy
}

// NewProxyHandler creates a new proxy handler for the given target URL
func NewProxyHandler(targetURL string) (*ProxyHandler, error) {
	// Parse the target URL
	target, err := url.Parse(targetURL)
	if err != nil {
		return nil, err
	}

	// Create the reverse proxy
	proxy := httputil.NewSingleHostReverseProxy(target)

	// Customize the proxy behavior
	proxy.Director = func(req *http.Request) {
		// Log the original request for debugging
		fmt.Printf("API Gateway Proxy: %s %s -> %s\n", req.Method, req.URL.Path, targetURL)

		// Set the target host
		req.URL.Scheme = target.Scheme
		req.URL.Host = target.Host

		// Remove the service prefix from the path
		// e.g., /ai-integration/health becomes /health
		originalPath := req.URL.Path
		if strings.HasPrefix(originalPath, "/ai-integration/") {
			// Remove "/ai-integration" prefix and keep the rest
			req.URL.Path = strings.TrimPrefix(originalPath, "/ai-integration")
			if req.URL.Path == "" {
				req.URL.Path = "/"
			}
		} else if strings.HasPrefix(originalPath, "/ai-integration") && len(originalPath) == len("/ai-integration") {
			// Handle exact match
			req.URL.Path = "/"
		}

		// Log the rewritten request
		fmt.Printf("API Gateway Proxy: Rewritten %s -> %s%s\n", originalPath, targetURL, req.URL.Path)

		// Set the host header
		req.Header.Set("X-Forwarded-Host", req.Header.Get("Host"))
		req.Header.Set("X-Forwarded-Proto", "http")
	}

	return &ProxyHandler{
		targetURL: targetURL,
		proxy:     proxy,
	}, nil
}

// HandleRequest processes the incoming request through the proxy
func (p *ProxyHandler) HandleRequest(c *gin.Context) {
	p.proxy.ServeHTTP(c.Writer, c.Request)
}

// GetTargetURL returns the target URL for this proxy
func (p *ProxyHandler) GetTargetURL() string {
	return p.targetURL
}
