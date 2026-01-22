// src/main.jsx

/**
 * Application Entry Point
 * 
 * This file is where React starts. It:
 *   1. Imports React and ReactDOM
 *   2. Imports your main App component
 *   3. Imports the CSS styles
 *   4. Mounts the App to the HTML element with id="root"
 * 
 * You typically don't need to modify this file unless you're adding:
 *   - Global providers (like Redux, React Router, etc.)
 *   - Global error boundaries
 *   - App-wide configuration
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './APP.jsx';
import './App.css';

/**
 * Render the app
 * 
 * ReactDOM.createRoot creates a root React node
 * document.getElementById('root') finds the <div id="root"> in index.html
 * .render(<App />) puts your App component inside that div
 * 
 * React.StrictMode is a development helper that:
 *   - Warns about deprecated APIs
 *   - Detects unexpected side effects
 *   - Only runs in development (removed in production builds)
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);