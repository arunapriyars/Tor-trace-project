from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class FeaturesPayload(BaseModel):
    features: list  # list of numbers

@app.get("/")
def home():
    return {"message": "TOR-TRACE backend is running!"}

def predict_traffic(features):
    # Dummy function (replace with real model later)
    total = sum(features)
    if total < 50:
        return "Normal Traffic"
    else:
        return "Heavy Traffic"

@app.post("/analyze")
async def analyze(payload: FeaturesPayload):
    result = predict_traffic(payload.features)
    return {"status": "ok", "result": result}