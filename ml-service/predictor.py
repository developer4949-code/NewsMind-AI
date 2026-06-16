# predictor.py

import pickle
import numpy as np

from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.sequence import pad_sequences

MAX_LEN = 34

LABELS = {
    0: "World",
    1: "Sports",
    2: "Business",
    3: "Sci/Tech"
}

with open(
    "tokenizer/tokenizer.pkl",
    "rb"
) as file:

    tokenizer = pickle.load(file)
ann_model = load_model(
    "../models/ann_model.keras"
)

rnn_model = load_model(
    "../models/rnn_model.keras"
)

lstm_model = load_model(
    "../models/lstm_model.keras"
)

gru_model = load_model(
    "../models/gru_model.keras"
)

attention_model = load_model(
    "../models/bilstm_attention.keras"
)

MODELS = {
    "ANN": ann_model,
    "RNN": rnn_model,
    "LSTM": lstm_model,
    "GRU": gru_model,
    "ATTENTION": attention_model
}

def preprocess_text(text):
    
    sequence = tokenizer.texts_to_sequences(
        [text]
    )

    padded = pad_sequences(
        sequence,
        maxlen=MAX_LEN,
        padding="post",
        truncating="post"
    )

    return padded
def predict_news(
    text,
    model_name
):
    
    processed_text = preprocess_text(
        text
    )

    model = MODELS[
        model_name.upper()
    ]

    prediction = model.predict(
        processed_text,
        verbose=0
    )

    predicted_class = np.argmax(
        prediction
    )

    confidence = float(
        np.max(prediction)
    ) * 100

    return {
        "prediction": LABELS[
            predicted_class
        ],
        "confidence": round(
            confidence,
            2
        )
    }
print(
    predict_news(
        "India launches new AI chip",
        "ANN"
    )
)