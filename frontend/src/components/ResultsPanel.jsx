// src/components/ResultsPanel.jsx

/**
 * ResultsPanel Component
 * 
 * Displays the predictions from the ML models in a clean, clinical format.
 * Shows:
 *   - Readmission risk as a percentage
 *   - Risk level with color coding (green/amber/red)
 *   - Expected length of stay
 * 
 * Props:
 *   - results: object containing { readmission, lengthOfStay }
 */

const ResultsPanel = ({ results }) => {
  // If no results yet, don't render anything
  if (!results) {
    return null;
  }

  const { readmission, lengthOfStay } = results;

  /**
   * Determine the CSS class for risk level color coding
   * 
   * This function maps the backend's risk_level string to a CSS class name.
   * We'll use these classes to apply different colors in our stylesheet.
   */
  const getRiskClass = (riskLevel) => {
    switch (riskLevel) {
      case 'low':
        return 'risk-low';
      case 'medium':
        return 'risk-medium';
      case 'high':
        return 'risk-high';
      default:
        return '';
    }
  };

  /**
   * Format risk level for display
   * 
   * Capitalizes the first letter: "low" → "Low"
   */
  const formatRiskLevel = (riskLevel) => {
    return riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1);
  };

  return (
    <div className="results-panel">
      <h2>Analysis Results</h2>
      
      <div className="results-grid">
        {/* Readmission Risk Card */}
        <div className="result-card">
          <h3>Readmission Risk</h3>
          <div className="result-value">
            {/* Convert decimal to percentage: 0.75 → 75% */}
            {(readmission.readmission_risk * 100).toFixed(1)}%
          </div>
          <div className={`risk-badge ${getRiskClass(readmission.risk_level)}`}>
            {formatRiskLevel(readmission.risk_level)} Risk
          </div>
          <p className="result-description">
            Probability of patient readmission within 30 days
          </p>
        </div>

        {/* Length of Stay Card */}
        <div className="result-card">
          <h3>Expected Length of Stay</h3>
          <div className="result-value">
            {/* Round to 1 decimal place */}
            {lengthOfStay.expected_length_of_stay_days.toFixed(1)} days
          </div>
          <p className="result-description">
            Predicted hospital stay duration
          </p>
        </div>
      </div>

      {/* Clinical Interpretation Guide */}
      <div className="interpretation-guide">
        <h4>Risk Level Guide</h4>
        <ul>
          <li>
            <span className="risk-badge risk-low">Low</span>
            <span>: Routine discharge planning</span>
          </li>
          <li>
            <span className="risk-badge risk-medium">Medium</span>
            <span>: Enhanced discharge planning and follow-up</span>
          </li>
          <li>
            <span className="risk-badge risk-high">High</span>
            <span>: Intensive discharge planning, case management, and early follow-up</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ResultsPanel;