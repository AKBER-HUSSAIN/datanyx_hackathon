from fastapi import APIRouter, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime, timedelta
from bson import ObjectId
from typing import List

from database import get_database
from models.schemas import DashboardStats
from routers.auth import get_current_user

router = APIRouter()

@router.get("/stats", response_model=DashboardStats)
async def get_dashboard_stats(
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get dashboard statistics"""
    user_id = ObjectId(current_user["id"])
    now = datetime.utcnow()
    today_start = datetime(now.year, now.month, now.day)
    week_start = today_start - timedelta(days=now.weekday())
    month_start = datetime(now.year, now.month, 1)
    
    # Today earnings
    today_earnings = await db.entries.aggregate([
        {"$match": {
            "userId": user_id,
            "type": "earning",
            "date": {"$gte": today_start}
        }},
        {"$group": {"_id": None, "total": {"$sum": "$amount"}}}
    ]).to_list(length=1)
    today_total = today_earnings[0]["total"] if today_earnings else 0.0
    
    # Week earnings
    week_earnings = await db.entries.aggregate([
        {"$match": {
            "userId": user_id,
            "type": "earning",
            "date": {"$gte": week_start}
        }},
        {"$group": {"_id": None, "total": {"$sum": "$amount"}}}
    ]).to_list(length=1)
    week_total = week_earnings[0]["total"] if week_earnings else 0.0
    
    # Month earnings
    month_earnings = await db.entries.aggregate([
        {"$match": {
            "userId": user_id,
            "type": "earning",
            "date": {"$gte": month_start}
        }},
        {"$group": {"_id": None, "total": {"$sum": "$amount"}}}
    ]).to_list(length=1)
    month_total = month_earnings[0]["total"] if month_earnings else 0.0
    
    # Total expenses
    expenses = await db.entries.aggregate([
        {"$match": {
            "userId": user_id,
            "type": "expense"
        }},
        {"$group": {"_id": None, "total": {"$sum": "$amount"}}}
    ]).to_list(length=1)
    expenses_total = expenses[0]["total"] if expenses else 0.0
    
    # Platform breakdown
    platform_breakdown = await db.entries.aggregate([
        {"$match": {
            "userId": user_id,
            "type": "earning",
            "date": {"$gte": month_start}
        }},
        {"$group": {
            "_id": "$platformId",
            "total": {"$sum": "$amount"},
            "count": {"$sum": 1}
        }},
        {"$lookup": {
            "from": "platforms",
            "localField": "_id",
            "foreignField": "_id",
            "as": "platform"
        }},
        {"$unwind": {"path": "$platform", "preserveNullAndEmptyArrays": True}},
        {"$project": {
            "platformId": {"$toString": "$_id"},
            "platformName": "$platform.name",
            "total": 1,
            "count": 1
        }}
    ]).to_list(length=100)
    
    # Expense breakdown
    expense_breakdown = await db.entries.aggregate([
        {"$match": {
            "userId": user_id,
            "type": "expense"
        }},
        {"$group": {
            "_id": "$expenseType",
            "total": {"$sum": "$amount"},
            "count": {"$sum": 1}
        }},
        {"$project": {
            "category": "$_id",
            "total": 1,
            "count": 1
        }}
    ]).to_list(length=100)
    
    return {
        "todayEarnings": today_total,
        "weekEarnings": week_total,
        "monthEarnings": month_total,
        "totalExpenses": expenses_total,
        "netSavings": month_total - expenses_total,
        "platformBreakdown": platform_breakdown,
        "expenseBreakdown": expense_breakdown
    }

