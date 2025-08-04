import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

interface Result {
  id: number;
  title: string;
  summary: string;
  url: string;
  timestamp: Date;
}

// API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_ENDPOINT = `${API_BASE_URL}/api/extract`;

function App() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load results from localStorage on component mount
  useEffect(() => {
    const savedResults = localStorage.getItem('ai-extractor-results');
    if (savedResults) {
      try {
        const parsed = JSON.parse(savedResults);
        setResults(parsed.map((r: any) => ({
          ...r,
          timestamp: new Date(r.timestamp)
        })));
      } catch (e) {
        console.error('Failed to load saved results');
      }
    }
  }, []);

  // Save results to localStorage whenever results change
  useEffect(() => {
    localStorage.setItem('ai-extractor-results', JSON.stringify(results));
  }, [results]);

  const handleExtract = async () => {
    if (!url.trim()) {
      setError("Please enter a valid URL");
      return;
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch {
      setError("Please enter a valid URL (e.g., https://example.com)");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post(API_ENDPOINT, {
        url: url.trim(),
      });
      
      const newResult: Result = {
        id: Date.now(),
        title: res.data.title,
        summary: res.data.summary,
        url: url.trim(),
        timestamp: new Date(),
      };

      setResults((prev) => [newResult, ...prev]);
      setSuccess("Content extracted successfully!");
      setUrl("");
      
      // Auto-clear success message after 3 seconds
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || "Failed to extract content. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const clearResults = () => {
    setResults([]);
    setSuccess("Results cleared successfully!");
    setTimeout(() => setSuccess(""), 3000);
  };

  const removeResult = (id: number) => {
    setResults(prev => prev.filter(r => r.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      handleExtract();
    }
  };

  const formatTimestamp = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🧠 AI Content Extractor</h1>
        <p>Extract and summarize content from any public article with advanced AI</p>
      </div>

      <div className="input-section">
        <div className="input-group">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Enter public article URL (e.g., https://example.com/article)"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError(""); // Clear error when user types
              }}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />
          </div>
          <button 
            className="extract-btn" 
            onClick={handleExtract} 
            disabled={loading || !url.trim()}
          >
            {loading ? (
              <>
                <span className="loading-spinner"></span>
                Processing...
              </>
            ) : (
              "Extract Content"
            )}
          </button>
        </div>

        {/* Error and Success Messages */}
        {error && (
          <div className="message error-message">
            <span className="message-icon">⚠️</span>
            {error}
          </div>
        )}
        
        {success && (
          <div className="message success-message">
            <span className="message-icon">✅</span>
            {success}
          </div>
        )}
      </div>

      {results.length > 0 && (
        <div className="results-section">
          <div className="results-header">
            <h2 className="results-title">
              Extracted Results ({results.length})
            </h2>
            <button className="clear-btn" onClick={clearResults}>
              Clear All
            </button>
          </div>

          <div className="results-grid">
            {results.map((item) => (
              <div key={item.id} className="result-card">
                <div className="result-header">
                  <span className="result-timestamp">
                    {formatTimestamp(item.timestamp)}
                  </span>
                  <button 
                    className="remove-btn"
                    onClick={() => removeResult(item.id)}
                    title="Remove this result"
                  >
                    ×
                  </button>
                </div>
                
                <a 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="result-url"
                >
                  {item.url}
                </a>
                
                <h3 className="result-title">{item.title}</h3>
                <p className="result-summary">{item.summary}</p>
                
                <div className="result-actions">
                  <button 
                    className="copy-btn"
                    onClick={() => {
                      navigator.clipboard.writeText(item.summary);
                      setSuccess("Summary copied to clipboard!");
                      setTimeout(() => setSuccess(""), 2000);
                    }}
                  >
                    📋 Copy Summary
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {results.length === 0 && (
        <div className="empty-state">
          <h3>Ready to Extract Content</h3>
          <p>Enter a URL above to start extracting and summarizing content with AI</p>
        </div>
      )}
    </div>
  );
}

export default App;
