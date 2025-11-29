from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from bson import ObjectId
from datetime import datetime

from database import get_database
from models.schemas import SavingsGoalCreate, SavingsGoalResponse
from routers.auth import get_current_user

router = APIRouter()

@router.get("/rules")
async def get_savings_rules(
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get savings rules for user"""
    # Get user's monthly earnings
    now = datetime.utcnow()
    month_start = datetime(now.year, now.month, 1)
    
    earnings = await db.entries.aggregate([
        {"$match": {
            "userId": ObjectId(current_user["id"]),
            "type": "earning",
            "date": {"$gte": month_start}
        }},
        {"$group": {"_id": None, "total": {"$sum": "$amount"}}}
    ]).to_list(length=1)
    
    monthly_earnings = earnings[0]["total"] if earnings else 0.0
    
    return {
        "roundUp": {
            "id": "roundup",
            "name": "Round-up Savings",
            "enabled": True,
            "amount": 15.0,
            "description": f"Save ₹15 daily can build ₹{15 * 30} monthly emergency buffer"
        },
        "fivePercent": {
            "id": "5percent",
            "name": "Save 5% of Each Earning",
            "enabled": False,
            "amount": monthly_earnings * 0.05,
            "description": "Automatically set aside 5% from every earning"
        },
        "fuelBuffer": {
            "id": "fuel",
            "name": "Fuel-Buffer Saving",
            "enabled": False,
            "amount": 500.0,
            "description": "Set aside ₹500 for fuel emergencies"
        }
    }

@router.get("/goals", response_model=List[SavingsGoalResponse])
async def get_savings_goals(
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get user savings goals"""
    goals = await db.savings_goals.find({
        "userId": ObjectId(current_user["id"])
    }).to_list(length=100)
    
    return [
        {
            "id": str(goal["_id"]),
            "name": goal["name"],
            "targetAmount": goal["targetAmount"],
            "currentAmount": goal.get("currentAmount", 0.0),
            "targetDate": goal["targetDate"],
            "description": goal.get("description"),
            "userId": current_user["id"],
            "createdAt": goal.get("createdAt", datetime.utcnow())
        }
        for goal in goals
    ]

@router.post("/goals", response_model=SavingsGoalResponse, status_code=status.HTTP_201_CREATED)
async def create_savings_goal(
    goal_data: SavingsGoalCreate,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Create a savings goal"""
    goal_dict = goal_data.dict()
    goal_dict["userId"] = ObjectId(current_user["id"])
    goal_dict["currentAmount"] = goal_dict.get("currentAmount", 0.0)
    goal_dict["createdAt"] = datetime.utcnow()
    
    result = await db.savings_goals.insert_one(goal_dict)
    goal = await db.savings_goals.find_one({"_id": result.inserted_id})
    
    return {
        "id": str(goal["_id"]),
        **goal_dict,
        "userId": current_user["id"]
    }

