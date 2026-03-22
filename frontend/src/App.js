import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [symbol, setSymbol] = useState('AAPL');
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const fetchStockData = async (ticker) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/api/quote?symbol=${ticker}`);
      if (!response.ok) {
        throw new Error('Failed to fetch stock data');
      }
      const data = await response.json();
      setStockData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockData(symbol);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (symbol.trim()) {
      fetchStockData(symbol.toUpperCase());
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Stock Dashboard</h1>
        <p className="subtitle">Real-time stock price tracking</p>
      </header>

      <main className="app-main">
        <div className="search-section">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
              placeholder="Enter stock symbol (e.g., AAPL, MSFT)"
              className="search-input"
            />
            <button type="submit" className="search-button">
              Search
            </button>
          </form>
        </div>

        <div className="content-section">
          {loading && <div className="loading">Loading...</div>}

          {error && <div className="error">Error: {error}</div>}

          {stockData && !loading && (
            <div className="stock-info">
              <div className="stock-header">
                <h2>{symbol}</h2>
                <p className="stock-price">
                  ${stockData.price || 'N/A'}
                </p>
              </div>

              <div className="stock-details">
                <div className="detail-card">
                  <span className="label">Current Price</span>
                  <span className="value">${stockData.price || 'N/A'}</span>
                </div>
                <div className="detail-card">
                  <span className="label">Status</span>
                  <span className="value">Active</span>
                </div>
              </div>

              <div className="dashboard-message">
                <p>Dashboard is running successfully!</p>
                <p>Backend: {API_URL}</p>
              </div>
            </div>
          )}

          {!loading && !error && !stockData && (
            <div className="welcome-message">
              <p>Enter a stock symbol to get started</p>
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 Stock Dashboard. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
