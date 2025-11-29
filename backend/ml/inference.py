import pickle
import os
import numpy as np
from datetime import datetime, timedelta
from typing import List, Dict
import pandas as pd

MODEL_PATH = os.path.join(os.path.dirname(__file__), "models")
models = {}

def load_ml_models():
    """Load ML models on startup"""
    global models
    try:
        # Try to load XGBoost model
        xgb_path = os.path.join(MODEL_PATH, "xgb_model.pkl")
        if os.path.exists(xgb_path):
            with open(xgb_path, "rb") as f:
                models["xgb"] = pickle.load(f)
        
        # Try to load Prophet model
        prophet_path = os.path.join(MODEL_PATH, "prophet_model.pkl")
        if os.path.exists(prophet_path):
            with open(prophet_path, "rb") as f:
                models["prophet"] = pickle.load(f)
        
        print("✅ ML models loaded")
    except Exception as e:
        print(f"⚠️ Could not load ML models: {e}")
        print("Using simple moving average fallback")

def generate_forecast(user_id: str, historical_data: List[Dict]) -> Dict:
    """Generate forecast for user"""
    if not historical_data or len(historical_data) < 7:
        return {
            "next1Day": 0.0,
            "next7Days": 0.0,
            "next30Days": 0.0,
            "confidence": 0.0,
            "data": [],
            "createdAt": datetime.utcnow()
        }
    
    # Convert to DataFrame
    df = pd.DataFrame(historical_data)
    df["date"] = pd.to_datetime(df["date"])
    df = df.sort_values("date")
    df = df.set_index("date")
    
    # Simple moving average forecast (fallback)
    window = min(7, len(df))
    avg_daily = df["amount"].tail(window).mean()
    
    # Calculate confidence based on data consistency
    std_dev = df["amount"].tail(window).std()
    mean_val = df["amount"].tail(window).mean()
    confidence = max(0.5, min(0.95, 1 - (std_dev / mean_val) if mean_val > 0 else 0.5))
    
    # Generate predictions
    next_1_day = avg_daily
    next_7_days = avg_daily * 7
    next_30_days = avg_daily * 30
    
    # Generate daily forecast data
    forecast_data = []
    start_date = datetime.utcnow()
    for i in range(30):
        date = start_date + timedelta(days=i+1)
        predicted = avg_daily
        lower = predicted * (1 - std_dev / mean_val) if mean_val > 0 else predicted * 0.8
        upper = predicted * (1 + std_dev / mean_val) if mean_val > 0 else predicted * 1.2
        
        forecast_data.append({
            "date": date,
            "predicted": float(predicted),
            "confidence": float(confidence),
            "lowerBound": float(lower),
            "upperBound": float(upper)
        })
    
    return {
        "next1Day": float(next_1_day),
        "next7Days": float(next_7_days),
        "next30Days": float(next_30_days),
        "confidence": float(confidence),
        "data": forecast_data,
        "createdAt": datetime.utcnow()
    }

