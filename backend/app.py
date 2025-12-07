from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import time
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load model bundle
bundle = joblib.load("model.joblib")
model = bundle["model"]
R2 = bundle["r2"]
MAE = bundle["mae"]
FEATURE_COLS = bundle["feature_cols"]

# Simple in-memory cache
prediction_cache = {}


def make_key(payload: dict):
    """
    Build a cache key from the input payload.
    """
    return (
        float(payload.get("transaction_date", 0)),
        float(payload.get("house_age", 0)),
        float(payload.get("distance_to_mrt", 0)),
        int(payload.get("num_convenience", 0)),
        float(payload.get("latitude", 0)),
        float(payload.get("longitude", 0)),
    )
    
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Real Estate Price Predictor API is running.",
        "endpoints": {
            "GET /metrics": "Model metrics (R2, MAE)",
            "POST /predict": "Predict house price"
        }
    })

@app.route("/metrics", methods=["GET"])
def metrics():
    """
    Return model evaluation metrics (R², MAE).
    """
    return jsonify(
        {
            "success": True,
            "r2": R2,
            "mae": MAE,
        }
    )


@app.route("/predict", methods=["POST"])
def predict():
    """
    Predict house price of unit area using UCI Real Estate Valuation model.
    Input JSON fields:
        - transaction_date (float, e.g., 2013.250)
        - house_age (float, years)
        - distance_to_mrt (float, meters)
        - num_convenience (int, number of convenience stores)
        - latitude (float, degrees)
        - longitude (float, degrees)
    """
    data = request.get_json() or {}

    required_fields = [
        "transaction_date",
        "house_age",
        "distance_to_mrt",
        "num_convenience",
        "latitude",
        "longitude",
    ]
    missing = [f for f in required_fields if f not in data or data[f] in ("", None)]

    if missing:
        return (
            jsonify(
                {
                    "success": False,
                    "error": f"Missing fields: {', '.join(missing)}",
                }
            ),
            400,
        )

    try:
        transaction_date = float(data["transaction_date"])
        house_age = float(data["house_age"])
        distance_to_mrt = float(data["distance_to_mrt"])
        num_convenience = int(data["num_convenience"])
        latitude = float(data["latitude"])
        longitude = float(data["longitude"])
    except ValueError:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "Invalid data types for one or more fields.",
                }
            ),
            400,
        )

    # Cache key
    key = make_key(data)
    if key in prediction_cache:
        cached_price = prediction_cache[key]
        return jsonify(
            {
                "success": True,
                "price": cached_price,
                "unit": "10000 NTD per Ping",
                "source": "cache",
            }
        )

    # Prepare DataFrame with exact column names expected by model
    input_df = pd.DataFrame(
        {
            "X1 transaction date": [transaction_date],
            "X2 house age": [house_age],
            "X3 distance to the nearest MRT station": [distance_to_mrt],
            "X4 number of convenience stores": [num_convenience],
            "X5 latitude": [latitude],
            "X6 longitude": [longitude],
        }
    )

    # Simulate small delay (heavy computation)
    time.sleep(0.5)

    predicted_price = float(model.predict(input_df)[0])

    prediction_cache[key] = predicted_price

    return jsonify(
        {
            "success": True,
            "price": predicted_price,
            "unit": "10000 NTD per Ping (1 Ping ≈ 3.3 m²)",
            "source": "model",
        }
    )

if __name__ == "__main__":
    app.run(debug=True)
