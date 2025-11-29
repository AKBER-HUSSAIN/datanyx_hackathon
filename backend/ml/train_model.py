"""
ML Model Training Script
Trains XGBoost and Prophet models on synthetic gig worker data
"""
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import xgboost as xgb
from prophet import Prophet
import pickle
import os
from datetime import datetime, timedelta

# Create models directory
os.makedirs("backend/ml/models", exist_ok=True)

def load_and_prepare_data(file_path: str):
    """Load and prepare training data"""
    df = pd.read_csv(file_path)
    
    # Convert date column
    df['date'] = pd.to_datetime(df['date'])
    
    # Aggregate daily earnings per user
    daily_earnings = df.groupby(['user_id', 'date'])['earnings'].sum().reset_index()
    daily_earnings = daily_earnings.sort_values(['user_id', 'date'])
    
    return daily_earnings

def create_features(df: pd.DataFrame):
    """Create time-series features"""
    df = df.copy()
    df['day_of_week'] = df['date'].dt.dayofweek
    df['day_of_month'] = df['date'].dt.day
    df['month'] = df['date'].dt.month
    df['week_of_year'] = df['date'].dt.isocalendar().week
    df['is_weekend'] = (df['day_of_week'] >= 5).astype(int)
    
    # Lag features
    df['earnings_lag1'] = df.groupby('user_id')['earnings'].shift(1)
    df['earnings_lag7'] = df.groupby('user_id')['earnings'].shift(7)
    df['earnings_lag30'] = df.groupby('user_id')['earnings'].shift(30)
    
    # Rolling statistics
    df['earnings_ma7'] = df.groupby('user_id')['earnings'].transform(lambda x: x.rolling(7, min_periods=1).mean())
    df['earnings_ma30'] = df.groupby('user_id')['earnings'].transform(lambda x: x.rolling(30, min_periods=1).mean())
    df['earnings_std7'] = df.groupby('user_id')['earnings'].transform(lambda x: x.rolling(7, min_periods=1).std())
    
    return df

def train_xgboost_model(df: pd.DataFrame):
    """Train XGBoost model"""
    print("Training XGBoost model...")
    
    # Prepare features
    feature_cols = [
        'day_of_week', 'day_of_month', 'month', 'week_of_year', 'is_weekend',
        'earnings_lag1', 'earnings_lag7', 'earnings_lag30',
        'earnings_ma7', 'earnings_ma30', 'earnings_std7'
    ]
    
    # Remove rows with NaN
    df_clean = df.dropna(subset=feature_cols + ['earnings'])
    
    X = df_clean[feature_cols]
    y = df_clean['earnings']
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, shuffle=False
    )
    
    # Train model
    model = xgb.XGBRegressor(
        n_estimators=100,
        max_depth=6,
        learning_rate=0.1,
        random_state=42
    )
    
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    mae = mean_absolute_error(y_test, y_pred)
    rmse = np.sqrt(mean_squared_error(y_test, y_pred))
    r2 = r2_score(y_test, y_pred)
    
    print(f"XGBoost Results:")
    print(f"  MAE: {mae:.2f}")
    print(f"  RMSE: {rmse:.2f}")
    print(f"  R²: {r2:.4f}")
    
    # Save model
    model_path = "backend/ml/models/xgb_model.pkl"
    with open(model_path, "wb") as f:
        pickle.dump(model, f)
    
    print(f"✅ Model saved to {model_path}")
    return model

def train_prophet_model(df: pd.DataFrame):
    """Train Prophet model (per user)"""
    print("Training Prophet model...")
    
    # For simplicity, train on aggregated data
    daily_agg = df.groupby('date')['earnings'].mean().reset_index()
    daily_agg.columns = ['ds', 'y']
    
    model = Prophet(
        yearly_seasonality=True,
        weekly_seasonality=True,
        daily_seasonality=False,
        seasonality_mode='multiplicative'
    )
    
    model.fit(daily_agg)
    
    # Save model
    model_path = "backend/ml/models/prophet_model.pkl"
    with open(model_path, "wb") as f:
        pickle.dump(model, f)
    
    print(f"✅ Model saved to {model_path}")
    return model

def main():
    """Main training function"""
    data_path = "data/GigEC_Final_Synthetic_Dataset.csv"
    
    if not os.path.exists(data_path):
        print(f"❌ Data file not found: {data_path}")
        print("Please provide the synthetic dataset")
        return
    
    print("Loading data...")
    df = load_and_prepare_data(data_path)
    print(f"Loaded {len(df)} records")
    
    print("Creating features...")
    df_features = create_features(df)
    
    print("Training models...")
    xgb_model = train_xgboost_model(df_features)
    prophet_model = train_prophet_model(df_features)
    
    print("✅ Training complete!")

if __name__ == "__main__":
    main()

