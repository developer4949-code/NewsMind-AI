from fastapi import FastAPI

from pydantic import BaseModel

from predictor import predict_news

app = FastAPI(
    title="NewsMind AI API"
)

class PredictionRequest(
    BaseModel
):
    
    text: str

    model: str


@app.get("/")
def home():
    
    return {
        "message":
        "NewsMind AI API Running"
    }


@app.post("/predict")
def predict(
    request:
    PredictionRequest
):
    
    result = predict_news(
        request.text,
        request.model
    )

    return result

@app.get("/models")
def get_models():

    return {
        "models": [
            "ANN",
            "RNN",
            "LSTM",
            "GRU",
            "ATTENTION"
        ]
    }
if model_name.upper() not in MODELS:
    
    raise ValueError(
        "Invalid model selected"
    )
from fastapi import HTTPException

@app.post("/predict")
def predict(request: PredictionRequest):

    try:

        result = predict_news(
            request.text,
            request.model
        )

        return result

    except Exception as e:

        raise HTTPException(
            status_code=400,
            detail=str(e)
        )
CATEGORY_INFO = {
    
    "World":
        "International and political news",

    "Sports":
        "Sports events and updates",

    "Business":
        "Finance, economy and market news",

    "Sci/Tech":
        "Technology and scientific news"
}
