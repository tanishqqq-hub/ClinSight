// src/api/client.js

/**
 * API Client for Hospital Risk Prediction System
 * 
 * This file contains all the logic for communicating with the FastAPI backend.
 * Why separate this? Because if the backend URL changes or we add authentication,
 * we only need to update this ONE file instead of searching through components.
 */

import axios from 'axios';

// Backend base URL - change this if your backend runs on a different port
const BASE_URL = 'http://127.0.0.1:8000';

/**
 * Predict readmission risk for a patient
 * 
 * @param {Object} patientData - Patient information matching the backend schema
 * @returns {Promise<Object>} - { readmission_risk: float, risk_level: string }
 * @throws {Error} - If the request fails
 */
export const predictReadmission = async (patientData) => {
  try {
    // axios.post sends a POST request
    // We send patientData as JSON in the request body
    const response = await axios.post(
      `${BASE_URL}/predict/readmission`,
      patientData,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    
    // Return just the data portion of the response
    return response.data;
  } catch (error) {
    // If the backend returns an error (like 422 validation error), throw a meaningful message
    if (error.response) {
      // Backend responded with an error status code
      throw new Error(
        `Backend error: ${error.response.status} - ${JSON.stringify(error.response.data)}`
      );
    } else if (error.request) {
      // Request was made but no response received (backend is down)
      throw new Error('Cannot reach backend. Is the FastAPI server running on port 8000?');
    } else {
      // Something else went wrong
      throw new Error(`Request failed: ${error.message}`);
    }
  }
};

/**
 * Predict expected length of stay for a patient
 * 
 * @param {Object} patientData - Patient information matching the backend schema
 * @returns {Promise<Object>} - { expected_length_of_stay_days: float }
 * @throws {Error} - If the request fails
 */
export const predictLengthOfStay = async (patientData) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/predict/length-of-stay`,
      patientData,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
    
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        `Backend error: ${error.response.status} - ${JSON.stringify(error.response.data)}`
      );
    } else if (error.request) {
      throw new Error('Cannot reach backend. Is the FastAPI server running on port 8000?');
    } else {
      throw new Error(`Request failed: ${error.message}`);
    }
  }
};

/**
 * Predict both readmission and length of stay in parallel
 * 
 * This is more efficient than calling each endpoint separately because
 * both requests happen at the same time instead of one after the other.
 * 
 * @param {Object} patientData - Patient information
 * @returns {Promise<Object>} - { readmission: {...}, lengthOfStay: {...} }
 * @throws {Error} - If either request fails
 */
export const predictBoth = async (patientData) => {
  try {
    // Promise.all runs both requests simultaneously
    const [readmissionResult, lengthOfStayResult] = await Promise.all([
      predictReadmission(patientData),
      predictLengthOfStay(patientData),
    ]);
    
    return {
      readmission: readmissionResult,
      lengthOfStay: lengthOfStayResult,
    };
  } catch (error) {
    // If either request fails, the error is caught here
    throw error;
  }
};