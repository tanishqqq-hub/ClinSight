// src/App.jsx

/**
 * Main Application Component
 * 
 * This is the top-level component that:
 *   1. Manages application state (loading, results, errors)
 *   2. Coordinates between PatientForm and ResultsPanel
 *   3. Calls the API when user submits the form
 * 
 * Think of this as the "controller" in MVC architecture.
 */

import { useState } from 'react';
import PatientForm from './components/PatientForm';
import ResultsPanel from './components/ResultsPanel';
import { predictBoth } from './api/client';
import './App.css';

function App() {
  /**
   * Application state
   * 
   * isLoading: true when waiting for API response
   * results: stores the predictions from backend
   * error: stores error message if something goes wrong
   */
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  /**
   * Handle form submission
   * 
   * This function is passed to PatientForm as a prop.
   * When the user clicks "Analyze Patient", PatientForm calls this function
   * with the validated patient data.
   * 
   * @param {Object} patientData - The validated patient information
   */
  const handleFormSubmit = async (patientData) => {
    // Clear any previous errors
    setError(null);
    
    // Clear previous results (so user sees loading state)
    setResults(null);
    
    // Show loading state (disables form, changes button text)
    setIsLoading(true);

    try {
      // Call both API endpoints simultaneously
      // This is an async operation, so we await the result
      const predictions = await predictBoth(patientData);
      
      // Store the results in state
      // This will trigger React to re-render and show the ResultsPanel
      setResults(predictions);
      
    } catch (err) {
      // If anything goes wrong, store the error message
      // We'll display this to the user
      setError(err.message);
      
      // Log to console for debugging (you can remove this in production)
      console.error('Prediction error:', err);
      
    } finally {
      // Whether success or failure, stop showing loading state
      // The "finally" block always runs, even if there was an error
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      {/* Header Section */}
      <header className="app-header">
        <h1>Hospital Patient Risk Scoring System</h1>
        <p className="subtitle">
          Clinical decision support tool for estimating readmission risk and expected length of stay
        </p>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {/* Patient Input Form */}
        <section className="form-section">
          <h2>Patient Information</h2>
          <PatientForm 
            onSubmit={handleFormSubmit} 
            isLoading={isLoading} 
          />
        </section>

        {/* Error Message (only shows if there's an error) */}
        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
            <p className="error-hint">
              Make sure your FastAPI backend is running on http://127.0.0.1:8000
            </p>
          </div>
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="loading-message">
            <div className="spinner"></div>
            <p>Analyzing patient data...</p>
          </div>
        )}

        {/* Results Section (only shows after successful prediction) */}
        {results && !isLoading && (
          <section className="results-section">
            <ResultsPanel results={results} />
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>⚠️ For clinical decision support only. Not a substitute for professional medical judgment.</p>
      </footer>
    </div>
  );
}

export default App;