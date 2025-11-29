from fastapi import APIRouter, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime, timedelta
from bson import ObjectId

from database import get_database
from models.schemas import ForecastResponse, ForecastData
from routers.auth import get_current_user
from ml.inference import generate_forecast

router = APIRouter()

@router.get("", response_model=ForecastResponse)
async def get_forecast(
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get income forecast for user"""
    user_id = current_user["id"]
    
    # Get user's historical earnings
    entries = await db.entries.find({
        "userId": ObjectId(user_id),
        "type": "earning"
    }).sort("date", 1).to_list(length=1000)
    
    if len(entries) < 7:
        # Not enough data, return default forecast
        return {
            "next1Day": 0.0,
            "next7Days": 0.0,
            "next30Days": 0.0,
            "confidence": 0.0,
            "data": [],
            "createdAt": datetime.utcnow()
        }
    
    # Prepare data for ML model
    historical_data = [
        {
            "date": entry["date"],
            "amount": entry["amount"]
        }
        for entry in entries
    ]
    
    # Generate forecast
    forecast = generate_forecast(user_id, historical_data)
    
    # Save forecast to database
    await db.forecasts.insert_one({
        "userId": ObjectId(user_id),
        "forecast": forecast,
        "createdAt": datetime.utcnow()
    })
    
    return forecast

