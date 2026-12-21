from pathlib import Path

import joblib
from fastapi import FastAPI
from pydantic import BaseModel


BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"

category_pipeline = joblib.load(
    MODEL_DIR / "category_pipeline.joblib"
)

priority_pipeline = joblib.load(
    MODEL_DIR / "priority_pipeline.joblib"
)

app = FastAPI(
    title="IT Support Ticket ML Service",
    version="1.0.0"
)


class TicketRequest(BaseModel):
    title: str
    description: str


@app.get("/health")
def health():
    return {
        "status": "UP",
        "message": "ML service is running"
    }


@app.post("/predict")
def predict(request: TicketRequest):
    text = f"{request.title} {request.description}"

    category = str(
        category_pipeline.predict([text])[0]
    )

    priority = str(
        priority_pipeline.predict([text])[0]
    )

    category_confidence = float(
        max(category_pipeline.predict_proba([text])[0])
    )

    priority_confidence = float(
        max(priority_pipeline.predict_proba([text])[0])
    )

    confidence = round(
        (category_confidence + priority_confidence) / 2,
        3
    )

    return {
        "category": category,
        "priority": priority,
        "confidence": confidence
    }