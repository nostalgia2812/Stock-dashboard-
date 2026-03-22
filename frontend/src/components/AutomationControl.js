import React, { useState, useCallback } from 'react';
import { browserAutomation } from '../services/browserAutomation';
import '../styles/AutomationControl.css';

/**
 * AutomationControl Component
 * Provides UI for browser automation and testing
 */
function AutomationControl() {
  const [isRunning, setIsRunning] = useState(false);
  const [targetUrl, setTargetUrl] = useState('');
  const [results, setResults] = useState([]);
  const [selectedAction, setSelectedAction] = useState('screenshot');
  const [actionParams, setActionParams] = useState({});

  const handleInitialize = useCallback(async () => {
    try {
      setIsRunning(true);
      const initialized = await browserAutomation.initialize();
      if (initialized) {
        setResults((prev) => [
          ...prev,
          { id: Date.now(), type: 'info', message: 'Browser Automation Service initialized' },
        ]);
      }
    } catch (error) {
      setResults((prev) => [
        ...prev,
        { id: Date.now(), type: 'error', message: `Initialization failed: ${error.message}` },
      ]);
    } finally {
      setIsRunning(false);
    }
  }, []);

  const handleNavigate = useCallback(async () => {
    if (!targetUrl) {
      setResults((prev) => [...prev, { id: Date.now(), type: 'error', message: 'Please enter a URL' }]);
      return;
    }

    try {
      setIsRunning(true);
      const result = await browserAutomation.navigateAndAutomate(targetUrl);
      setResults((prev) => [
        ...prev,
        { id: Date.now(), type: result.success ? 'success' : 'error', message: JSON.stringify(result, null, 2) },
      ]);
    } catch (error) {
      setResults((prev) => [
        ...prev,
        { id: Date.now(), type: 'error', message: `Navigation failed: ${error.message}` },
      ]);
    } finally {
      setIsRunning(false);
    }
  }, [targetUrl]);

  const handleExecuteAction = useCallback(async () => {
    try {
      setIsRunning(true);
      const action = { type: selectedAction, ...actionParams };
      const result = await browserAutomation.executeAction(action);
      setResults((prev) => [
        ...prev,
        { id: Date.now(), type: result.success ? 'success' : 'error', message: JSON.stringify(result, null, 2) },
      ]);
    } catch (error) {
      setResults((prev) => [
        ...prev,
        { id: Date.now(), type: 'error', message: `Action failed: ${error.message}` },
      ]);
    } finally {
      setIsRunning(false);
    }
  }, [selectedAction, actionParams]);

  const handleAnalyzePerformance = useCallback(async () => {
    if (!targetUrl) {
      setResults((prev) => [...prev, { id: Date.now(), type: 'error', message: 'Please enter a URL' }]);
      return;
    }

    try {
      setIsRunning(true);
      const result = await browserAutomation.analyzePerformance(targetUrl);
      setResults((prev) => [
        ...prev,
        { id: Date.now(), type: result.success ? 'success' : 'error', message: JSON.stringify(result, null, 2) },
      ]);
    } catch (error) {
      setResults((prev) => [
        ...prev,
        { id: Date.now(), type: 'error', message: `Performance analysis failed: ${error.message}` },
      ]);
    } finally {
      setIsRunning(false);
    }
  }, [targetUrl]);

  const handleClearResults = useCallback(() => {
    setResults([]);
  }, []);

  const getResultStyle = (type) => {
    switch (type) {
      case 'success':
        return { backgroundColor: '#d4edda', borderColor: '#28a745', color: '#155724' };
      case 'error':
        return { backgroundColor: '#f8d7da', borderColor: '#dc3545', color: '#721c24' };
      case 'info':
        return { backgroundColor: '#d1ecf1', borderColor: '#0c5460', color: '#0c5460' };
      default:
        return {};
    }
  };

  return (
    <div className="automation-control-container">
      <h2>Browser Automation Control</h2>

      <div className="automation-section">
        <h3>Initialization</h3>
        <button onClick={handleInitialize} disabled={isRunning} className="automation-btn btn-primary">
          {isRunning ? 'Initializing...' : 'Initialize Service'}
        </button>
      </div>

      <div className="automation-section">
        <h3>Navigation & Automation</h3>
        <div className="form-group">
          <label htmlFor="target-url">Target URL:</label>
          <input
            id="target-url"
            type="text"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            placeholder="https://example.com"
            disabled={isRunning}
            className="automation-input"
          />
        </div>
        <div className="button-group">
          <button onClick={handleNavigate} disabled={isRunning} className="automation-btn btn-success">
            {isRunning ? 'Navigating...' : 'Navigate'}
          </button>
          <button onClick={handleAnalyzePerformance} disabled={isRunning} className="automation-btn btn-info">
            {isRunning ? 'Analyzing...' : 'Analyze Performance'}
          </button>
        </div>
      </div>

      <div className="automation-section">
        <h3>Execute Action</h3>
        <div className="form-group">
          <label htmlFor="action-select">Action Type:</label>
          <select
            id="action-select"
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
            disabled={isRunning}
            className="automation-select"
          >
            <option value="screenshot">Take Screenshot</option>
            <option value="click">Click Element</option>
            <option value="fill">Fill Input</option>
            <option value="waitFor">Wait for Element</option>
            <option value="evaluate">Evaluate Script</option>
          </select>
        </div>

        {selectedAction === 'click' && (
          <div className="form-group">
            <label htmlFor="selector">CSS Selector:</label>
            <input
              id="selector"
              type="text"
              value={actionParams.selector || ''}
              onChange={(e) => setActionParams({ ...actionParams, selector: e.target.value })}
              placeholder=".button-class"
              disabled={isRunning}
              className="automation-input"
            />
          </div>
        )}

        {selectedAction === 'fill' && (
          <>
            <div className="form-group">
              <label htmlFor="fill-selector">CSS Selector:</label>
              <input
                id="fill-selector"
                type="text"
                value={actionParams.selector || ''}
                onChange={(e) => setActionParams({ ...actionParams, selector: e.target.value })}
                placeholder=".input-class"
                disabled={isRunning}
                className="automation-input"
              />
            </div>
            <div className="form-group">
              <label htmlFor="fill-text">Text to Fill:</label>
              <input
                id="fill-text"
                type="text"
                value={actionParams.text || ''}
                onChange={(e) => setActionParams({ ...actionParams, text: e.target.value })}
                placeholder="Enter text"
                disabled={isRunning}
                className="automation-input"
              />
            </div>
          </>
        )}

        <button onClick={handleExecuteAction} disabled={isRunning} className="automation-btn btn-warning">
          {isRunning ? 'Executing...' : 'Execute Action'}
        </button>
      </div>

      <div className="automation-section">
        <div className="results-header">
          <h3>Results</h3>
          <button onClick={handleClearResults} disabled={isRunning} className="automation-btn btn-small">
            Clear
          </button>
        </div>
        <div className="automation-results">
          {results.length === 0 ? (
            <p className="no-results">No results yet. Execute an action to see results.</p>
          ) : (
            results.map((result) => (
              <div key={result.id} className="result-item" style={getResultStyle(result.type)}>
                <strong>{result.type.toUpperCase()}</strong>
                <pre>{result.message}</pre>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AutomationControl;
