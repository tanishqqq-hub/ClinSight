from fastapi import FastAPI
from pydantic import BaseModel
import numpy as np
import joblib
import pandas as pd

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Hospital ML Api")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, be more specific
    allow_methods=["*"],
    allow_headers=["*"],
)

w_logistic = np.load("models/logistic_w.npy", allow_pickle=True)
b_logistic = np.load("models/logistic_b.npy", allow_pickle=True)

w_linear = np.load("models/linear_w.npy", allow_pickle=True)
b_linear = np.load("models/linear_b.npy", allow_pickle=True)

scaler = joblib.load("models/scaler.pkl")
feature_columns = joblib.load("models/feature_columns.pkl")

@app.get("/health")
def health_check():
    return {"status" : "ok"}


''' Users (or frontend) can:

Send strings instead of numbers

Miss fields

Send nonsense

We must validate inputs.

FastAPI uses Pydantic models for this.'''


class PatientInput(BaseModel):
    age: int
    gender: str
    num_lab_procedures: int
    num_medications:int
    num_diagnoses:int
    num_inpatient:int

def sigmoid(z):
    return 1 / (1 + np.exp(-z))


def age_to_bucket(age: int) -> str:
    lower = (age // 10) * 10
    upper = lower + 10
    return f"[{lower}-{upper})"

def preprocess_patient(patient):
    data = {
        "num_lab_procedures": patient.num_lab_procedures,
        "num_medications": patient.num_medications,
        "number_diagnoses": patient.num_diagnoses,
        "number_inpatient": patient.num_inpatient,
        "age": age_to_bucket(patient.age),
        "gender": patient.gender
    }

    df = pd.DataFrame([data])

    # Same encoding logic as training
    df_encoded = pd.get_dummies(df)

    # Force exact training feature order
    df_encoded = df_encoded.reindex(
        columns=feature_columns,
        fill_value=0
    )

    # Apply the same scaler
    X_scaled = scaler.transform(df_encoded)

    return X_scaled 


'''
understand this and age and gender encoding remaning inshort give fastapi phase 8 a full shot'''

@app.post("/predict/readmission")
def predict_readmission(patient: PatientInput):
    X = preprocess_patient(patient)

    prob = sigmoid(X @ w_logistic + b_logistic)[0][0]

    return {
        "readmission_risk": round(float(prob), 3),
        "risk_level": (
            "high" if prob >= 0.3 else
            "medium" if prob >= 0.15 else
            "low"
        )
    }

@app.post("/predict/length-of-stay")
def predict_los(patient: PatientInput):
    X = preprocess_patient(patient)

    los = (X @ w_linear + b_linear)[0][0]

    return {
        "expected_length_of_stay_days": round(float(los), 2)
    }





