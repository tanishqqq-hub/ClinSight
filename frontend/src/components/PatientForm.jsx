// src/components/PatientForm.jsx

/**
 * PatientForm Component
 * 
 * This component renders the form where users enter patient data.
 * It manages the form state (what the user has typed) and validates input.
 * 
 * Props:
 *   - onSubmit: function to call when form is submitted
 *   - isLoading: boolean indicating if we're waiting for API response
 */

import { useState } from 'react';

const PatientForm = ({ onSubmit, isLoading }) => {
  /**
   * Form state management using React hooks
   * 
   * useState creates a "state variable" that React watches.
   * When the state changes, React re-renders the component.
   * 
   * Each field has a default value that matches the backend's expected data type.
   */
  const [formData, setFormData] = useState({
    age: '',
    gender: 'Male',
    num_lab_procedures: '',
    num_medications: '',
    num_diagnoses: '',
    num_inpatient: '',
  });

  /**
   * Handle input changes
   * 
   * This function is called whenever the user types in any input field.
   * It updates the formData state with the new value.
   * 
   * The "e.target.name" gives us which field changed (e.g., "age")
   * The "e.target.value" gives us the new value the user entered
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData((prev) => ({
      ...prev,  // Keep all other fields the same
      [name]: value,  // Update only the changed field
    }));
  };

  /**
   * Handle form submission
   * 
   * This runs when the user clicks "Analyze Patient".
   * It validates the data and sends it to the parent component (App.jsx).
   */
  const handleSubmit = (e) => {
    e.preventDefault();  // Prevent page reload (default form behavior)
    
    // Convert string inputs to numbers (backend expects integers)
    // The form inputs are always strings, but our backend needs numbers
    const payload = {
      age: parseInt(formData.age, 10),
      gender: formData.gender,
      num_lab_procedures: parseInt(formData.num_lab_procedures, 10),
      num_medications: parseInt(formData.num_medications, 10),
      num_diagnoses: parseInt(formData.num_diagnoses, 10),
      num_inpatient: parseInt(formData.num_inpatient, 10),
    };
    
    // Validate that all numbers are valid
    // isNaN = "is Not a Number"
    if (
      isNaN(payload.age) ||
      isNaN(payload.num_lab_procedures) ||
      isNaN(payload.num_medications) ||
      isNaN(payload.num_diagnoses) ||
      isNaN(payload.num_inpatient)
    ) {
      alert('Please fill in all fields with valid numbers');
      return;
    }
    
    // Send the validated data to the parent component
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="patient-form">
      <div className="form-grid">
        {/* Age Input */}
        <div className="form-group">
          <label htmlFor="age">
            Age
            <span className="required">*</span>
          </label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            min="0"
            max="120"
            required
            disabled={isLoading}
            placeholder="Enter age (0-120)"
          />
        </div>

        {/* Gender Select */}
        <div className="form-group">
          <label htmlFor="gender">
            Gender
            <span className="required">*</span>
          </label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            disabled={isLoading}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        {/* Number of Lab Procedures */}
        <div className="form-group">
          <label htmlFor="num_lab_procedures">
            Number of Lab Procedures
            <span className="required">*</span>
          </label>
          <input
            type="number"
            id="num_lab_procedures"
            name="num_lab_procedures"
            value={formData.num_lab_procedures}
            onChange={handleChange}
            min="0"
            required
            disabled={isLoading}
            placeholder="e.g., 5"
          />
        </div>

        {/* Number of Medications */}
        <div className="form-group">
          <label htmlFor="num_medications">
            Number of Medications
            <span className="required">*</span>
          </label>
          <input
            type="number"
            id="num_medications"
            name="num_medications"
            value={formData.num_medications}
            onChange={handleChange}
            min="0"
            required
            disabled={isLoading}
            placeholder="e.g., 10"
          />
        </div>

        {/* Number of Diagnoses */}
        <div className="form-group">
          <label htmlFor="num_diagnoses">
            Number of Diagnoses
            <span className="required">*</span>
          </label>
          <input
            type="number"
            id="num_diagnoses"
            name="num_diagnoses"
            value={formData.num_diagnoses}
            onChange={handleChange}
            min="0"
            required
            disabled={isLoading}
            placeholder="e.g., 3"
          />
        </div>

        {/* Number of Inpatient Visits */}
        <div className="form-group">
          <label htmlFor="num_inpatient">
            Number of Inpatient Visits
            <span className="required">*</span>
          </label>
          <input
            type="number"
            id="num_inpatient"
            name="num_inpatient"
            value={formData.num_inpatient}
            onChange={handleChange}
            min="0"
            required
            disabled={isLoading}
            placeholder="e.g., 2"
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="submit-button"
        disabled={isLoading}
      >
        {isLoading ? 'Analyzing...' : 'Analyze Patient'}
      </button>
    </form>
  );
};

export default PatientForm;