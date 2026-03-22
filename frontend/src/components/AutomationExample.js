/**
 * AutomationExample Component
 * Demonstrates practical use cases for browser automation with the Stock Dashboard
 */

import React, { useState } from 'react';
import { browserAutomation } from '../services/browserAutomation';
import '../styles/AutomationExample.css';

function AutomationExample() {
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState([]);

  const addLog = (message, type = 'info') => {
    setLogs((prev) => [
      ...prev,
      {
        id: Date.now(),
        message,
        type,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const clearLogs = () => {
    setLogs([]);
  };

  /**
   * Example 1: Monitor Stock Price
   * Automated monitoring of a stock's real-time price
   */
  const handleMonitorStockPrice = async () => {
    try {
      setIsRunning(true);
      addLog('Starting stock price monitoring...', 'info');

      await browserAutomation.initialize();
      addLog('Browser automation initialized', 'success');

      // Simulate monitoring by taking a screenshot
      const screenshot = await browserAutomation.takeScreenshot();
      addLog(`Screenshot captured: ${screenshot.filename}`, 'success');

      addLog('Stock price monitoring complete', 'success');
    } catch (error) {
      addLog(`Error: ${error.message}`, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  /**
   * Example 2: Analyze Page Performance
   * Get performance metrics for the dashboard
   */
  const handleAnalyzePerformance = async () => {
    try {
      setIsRunning(true);
      addLog('Starting performance analysis...', 'info');

      await browserAutomation.initialize();
      addLog('Browser automation initialized', 'success');

      const result = await browserAutomation.analyzePerformance(window.location.href);
      if (result.success) {
        addLog('Performance analysis completed', 'success');
        addLog(`Metrics: ${JSON.stringify(result, null, 2)}`, 'info');
      }
    } catch (error) {
      addLog(`Error: ${error.message}`, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  /**
   * Example 3: Run Network Diagnostics
   * Check network requests and performance
   */
  const handleRunNetworkDiagnostics = async () => {
    try {
      setIsRunning(true);
      addLog('Starting network diagnostics...', 'info');

      await browserAutomation.initialize();
      addLog('Browser automation initialized', 'success');

      const networkRequests = await browserAutomation.getNetworkRequests();
      if (networkRequests.success) {
        addLog('Network diagnostics completed', 'success');
        addLog(
          `Network requests captured: ${
            networkRequests.requests ? networkRequests.requests.length : 0
          }`,
          'info'
        );
      }
    } catch (error) {
      addLog(`Error: ${error.message}`, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  /**
   * Example 4: Automated Testing Workflow
   * Simulate a complete testing workflow
   */
  const handleRunTestWorkflow = async () => {
    try {
      setIsRunning(true);
      addLog('Starting automated test workflow...', 'info');

      await browserAutomation.initialize();
      addLog('Browser automation initialized', 'success');

      // Step 1: Screenshot of initial state
      addLog('Step 1: Taking screenshot of initial state...', 'info');
      await browserAutomation.takeScreenshot();
      addLog('Initial state captured', 'success');

      // Step 2: Simulate stock search
      addLog('Step 2: Simulating stock search...', 'info');
      await browserAutomation.executeAction({
        type: 'fill',
        selector: 'input.search-input',
        text: 'GOOGL',
      });
      addLog('Stock symbol entered: GOOGL', 'success');

      // Step 3: Simulate search submission
      addLog('Step 3: Submitting search...', 'info');
      await browserAutomation.executeAction({
        type: 'click',
        selector: 'button.search-button',
      });
      addLog('Search submitted', 'success');

      // Step 4: Wait for results
      addLog('Step 4: Waiting for results...', 'info');
      await browserAutomation.executeAction({
        type: 'waitFor',
        selector: '.stock-info',
        timeout: 5000,
      });
      addLog('Results loaded', 'success');

      // Step 5: Final screenshot
      addLog('Step 5: Taking final screenshot...', 'info');
      await browserAutomation.takeScreenshot();
      addLog('Final state captured', 'success');

      addLog('Test workflow completed successfully!', 'success');
    } catch (error) {
      addLog(`Error: ${error.message}`, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  /**
   * Example 5: Run Lighthouse Audit
   * Comprehensive performance and best practices audit
   */
  const handleRunLighthouseAudit = async () => {
    try {
      setIsRunning(true);
      addLog('Starting Lighthouse audit...', 'info');

      await browserAutomation.initialize();
      addLog('Browser automation initialized', 'success');

      const auditResult = await browserAutomation.runLighthouseAudit(window.location.href);
      if (auditResult.success) {
        addLog('Lighthouse audit completed', 'success');
        addLog(
          'Audit includes: Performance, Accessibility, Best Practices, SEO',
          'info'
        );
      }
    } catch (error) {
      addLog(`Error: ${error.message}`, 'error');
    } finally {
      setIsRunning(false);
    }
  };

  const getLogStyle = (type) => {
    switch (type) {
      case 'success':
        return { color: '#28a745', borderLeft: '4px solid #28a745' };
      case 'error':
        return { color: '#dc3545', borderLeft: '4px solid #dc3545' };
      case 'info':
        return { color: '#17a2b8', borderLeft: '4px solid #17a2b8' };
      default:
        return {};
    }
  };

  return (
    <div className="automation-example-container">
      <h2>Browser Automation Examples</h2>
      <p className="subtitle">
        Practical examples of automated testing and monitoring for the Stock Dashboard
      </p>

      <div className="examples-grid">
        <button
          onClick={handleMonitorStockPrice}
          disabled={isRunning}
          className="example-button"
          title="Monitor stock price in real-time"
        >
          <span className="example-icon">📊</span>
          <span className="example-name">Monitor Stock Price</span>
        </button>

        <button
          onClick={handleAnalyzePerformance}
          disabled={isRunning}
          className="example-button"
          title="Analyze page performance metrics"
        >
          <span className="example-icon">⚡</span>
          <span className="example-name">Analyze Performance</span>
        </button>

        <button
          onClick={handleRunNetworkDiagnostics}
          disabled={isRunning}
          className="example-button"
          title="Run network diagnostics"
        >
          <span className="example-icon">🌐</span>
          <span className="example-name">Network Diagnostics</span>
        </button>

        <button
          onClick={handleRunTestWorkflow}
          disabled={isRunning}
          className="example-button"
          title="Run complete automated test workflow"
        >
          <span className="example-icon">✅</span>
          <span className="example-name">Run Test Workflow</span>
        </button>

        <button
          onClick={handleRunLighthouseAudit}
          disabled={isRunning}
          className="example-button"
          title="Run Lighthouse audit"
        >
          <span className="example-icon">🔍</span>
          <span className="example-name">Lighthouse Audit</span>
        </button>
      </div>

      <div className="logs-section">
        <div className="logs-header">
          <h3>Automation Logs</h3>
          <button onClick={clearLogs} disabled={isRunning} className="clear-logs-btn">
            Clear Logs
          </button>
        </div>

        <div className="logs-container">
          {logs.length === 0 ? (
            <p className="empty-logs">No logs yet. Click an example to start.</p>
          ) : (
            logs.map((log) => (
              <div
                key={log.id}
                className={`log-entry log-${log.type}`}
                style={getLogStyle(log.type)}
              >
                <span className="log-timestamp">[{log.timestamp}]</span>
                <span className="log-message">{log.message}</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="info-section">
        <h3>ℹ️ About Browser Automation</h3>
        <p>
          These examples demonstrate how to use the Chrome DevTools MCP server for automated
          testing and monitoring of the Stock Dashboard. The automation service can:
        </p>
        <ul>
          <li>Navigate to URLs and interact with page elements</li>
          <li>Capture screenshots and DOM snapshots</li>
          <li>Monitor performance metrics and network requests</li>
          <li>Execute JavaScript in the browser context</li>
          <li>Run comprehensive audits (Lighthouse, etc.)</li>
          <li>Automate testing workflows</li>
        </ul>
        <p>
          For more information, see the <strong>MCP_INTEGRATION_GUIDE.md</strong> file in the
          frontend directory.
        </p>
      </div>
    </div>
  );
}

export default AutomationExample;
