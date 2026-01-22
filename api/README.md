# Hospital ML Backend API

## Overview
This service is the backend component of the **Hospital Patient Risk Scoring System**.
It exposes machine learning predictions via a REST API and acts as the single interface
between the frontend and trained ML models.

The backend is responsible for:
- Input validation
- Consistent preprocessing
- Model inference
- Safe, bounded outputs

The frontend never accesses models or preprocessing logic directly.

---

## Responsibilities
The backend performs the following tasks:

- Accepts structured patient data via HTTP requests
- Validates inputs using strict schemas
- Applies the **same preprocessing pipeline used during training**
- Runs trained machine learning models
- Returns clinician-friendly predictions
- Handles invalid inputs and extreme outputs safely

---

## API Endpoints

### Health Check
```

GET /health

````

**Response**
```json
{
  "status": "ok"
}
````

Used for service monitoring and deployment checks.

---

### Predict Readmission Risk

```
POST /predict/readmission
```

**Request Body**

```json
{
  "age": 65,
  "gender": "Male",
  "num_lab_procedures": 40,
  "num_medications": 10,
  "number_diagnoses": 5,
  "num_inpatient": 2
}
```

**Response**

```json
{
  "readmission_risk": 0.27,
  "risk_level": "medium"
}
```

* `readmission_risk` is a probability (0–1)
* `risk_level` is derived using configurable thresholds

---

### Predict Length of Stay

```
POST /predict/length-of-stay
```

**Request Body**

```json
{
  "age": 65,
  "gender": "Male",
  "num_lab_procedures": 40,
  "num_medications": 10,
  "number_diagnoses": 5,
  "num_inpatient": 2
}
```

**Response**

```json
{
  "expected_length_of_stay_days": 4.3
}
```

---

## Preprocessing Pipeline

This backend uses a **unified preprocessing pipeline** that exactly matches the
training-time preprocessing.

Steps include:

* Age bucketing (e.g. `[60-70)`)
* One-hot encoding of categorical features
* Feature alignment using a saved feature schema
* Feature scaling using a saved scaler

This ensures:

* No training–serving skew
* Stable predictions
* Reproducible behavior

---

## Model Artifacts

The backend loads pre-trained artifacts at startup:

* Logistic regression weights (readmission)
* Linear regression weights (length of stay)
* Feature scaler
* Feature column order

All artifacts are stored in the `models/` directory and are version-controlled.

---

## Input Validation & Safety

* All inputs are validated using **Pydantic**
* Invalid or missing fields result in `422` errors
* Extreme model outputs are bounded to safe operational ranges
* The API never crashes on malformed input

This is critical for real-world clinical systems.

---

## Error Handling

* Backend failures return clear HTTP errors
* Frontend-facing responses are always structured JSON
* Logging is enabled for inference debugging

---

## Running the Backend

### Install dependencies

```bash
pip install -r requirements.txt
```

### Start the server

```bash
uvicorn backend.main:app --reload
```

### API Documentation

Once running, interactive API documentation is available at:

```
http://127.0.0.1:8000/docs
```

---

## Design Principles

* Models are **never retrained** inside the API
* Frontend never accesses ML artifacts directly
* Preprocessing is shared and versioned
* Business logic (thresholds) is configurable
* ML logic and API logic are strictly separated

---

## Disclaimer

This backend provides **decision-support predictions only**.
It is not intended to replace clinical judgment or diagnostic workflows.

```


