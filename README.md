
# 🏥 Hospital Patient Risk Scoring System

**Clinical Decision Support Platform (ML-Powered)**

A production-oriented machine learning system designed to support clinicians in identifying high-risk patients at discharge by predicting:

* **30-day readmission risk**
* **Expected hospital length of stay**

This system is built as a **full-stack ML product**, not a notebook or demo — with strict separation between frontend, backend, and model logic.

---

## 🎯 Problem Context

Public hospitals operate under severe time and resource constraints.
Clinicians often have **5–7 minutes per patient** at discharge, making it difficult to proactively identify patients who require enhanced follow-up care.

Although hospitals collect large volumes of patient data, this data is rarely transformed into **actionable, real-time decision support**.

This project addresses that gap.

---

## 🧠 What This System Is (and Is Not)

### ✅ This **is**

* A **clinical decision-support system**
* A **production-style ML inference pipeline**
* A **frontend + backend + model integration**
* Designed with **safety, validation, and reproducibility** in mind

### ❌ This is **not**

* A diagnostic tool
* A model training playground
* A notebook-only ML project

Predictions are meant to **assist**, not replace, clinical judgment.

---

## 🏗️ System Architecture

```
┌──────────────────┐
│   React Frontend │
│  (Clinical UI)   │
└────────┬─────────┘
         │ HTTP (JSON)
         ▼
┌──────────────────┐
│  FastAPI Backend │
│  - Validation    │
│  - Preprocessing │
│  - Inference     │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  ML Artifacts    │
│  - Trained Models│
│  - Scaler        │
│  - Feature Schema│
└──────────────────┘
```

**Key rule:**
👉 The frontend never touches ML logic.
👉 Models are never retrained inside the API.

---

## 🔍 Core Capabilities

### 1️⃣ Readmission Risk Prediction

* Outputs a **probability (0–1)**
* Converts probability into **Low / Medium / High risk**
* Risk thresholds are configurable and explicit

### 2️⃣ Length of Stay Estimation

* Predicts expected inpatient stay (in days)
* Outputs are bounded to safe operational ranges

### 3️⃣ Clinician-Friendly Interface

* Color-coded risk indicators
* Clear clinical guidance per risk level
* Fast, minimal input workflow

---


## 🛠️ Technology Stack

### Frontend

* React 18
* Vite
* Axios
* Modern CSS (Flexbox, Grid)
* Accessible, responsive UI

### Backend

* FastAPI
* Pydantic (strict schema validation)
* Uvicorn

### Machine Learning

* Pre-trained regression models
* Unified preprocessing pipeline
* Versioned feature schema & scaler
* Deterministic inference

---

## 🔐 Safety & Reliability Principles

* Strict input validation (Pydantic)
* No training-serving skew
* Bounded model outputs
* Structured JSON errors
* Health check endpoint for monitoring
* No direct access to ML artifacts from UI

This mirrors **real clinical ML deployment constraints**.

---

## 🚀 Running the System (Local)

### 1️⃣ Start Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

### 2️⃣ Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 🌍 Deployment Readiness

* Frontend builds to static assets (`dist/`)
* Backend is container-ready
* Clear separation enables:

  * Vercel / Netlify (frontend)
  * Docker / VM / Cloud Run (backend)
* API documentation auto-generated via Swagger

---

## 📈 Intended Impact

* Help clinicians **prioritize high-risk patients**
* Support better discharge planning
* Reduce preventable readmissions
* Demonstrate how ML can be responsibly integrated into healthcare workflows

---

## ⚠️ Disclaimer

This system provides **decision-support predictions only**.
It must always be used alongside professional medical judgment and institutional protocols.

---

## ⭐ Why This Project Matters

This repository demonstrates:

* End-to-end ML system thinking
* Production-grade separation of concerns
* Awareness of real-world healthcare constraints
* ML engineering beyond notebooks

It is designed to be **reviewed, discussed, and extended**, not just run.

---

**Built to show how machine learning should be applied — carefully, responsibly, and usefully.**
<br>
Author-Tanishq Deshpande

