from datetime import datetime
from typing import Optional
from bson import ObjectId
from pymongo import ReturnDocument

class UserModel:
    @staticmethod
    def user_helper(user) -> dict:
        return {
            "id": str(user["_id"]),
            "name": user["name"],
            "phone": user["phone"],
            "email": user.get("email"),
            "vehicleType": user.get("vehicleType", "bike"),
            "fuelCostPerKm": user.get("fuelCostPerKm", 5.0),
            "workingHoursPerWeek": user.get("workingHoursPerWeek", 40),
            "taxSlab": user.get("taxSlab", "new"),
            "createdAt": user.get("createdAt", datetime.utcnow()),
            "updatedAt": user.get("updatedAt", datetime.utcnow()),
        }
    
    @staticmethod
    async def create_user(db, user_data: dict):
        user_data["createdAt"] = datetime.utcnow()
        user_data["updatedAt"] = datetime.utcnow()
        result = await db.users.insert_one(user_data)
        user = await db.users.find_one({"_id": result.inserted_id})
        return UserModel.user_helper(user)
    
    @staticmethod
    async def get_user_by_id(db, user_id: str):
        user = await db.users.find_one({"_id": ObjectId(user_id)})
        return UserModel.user_helper(user) if user else None
    
    @staticmethod
    async def get_user_by_phone(db, phone: str):
        user = await db.users.find_one({"phone": phone})
        return UserModel.user_helper(user) if user else None
    
    @staticmethod
    async def get_user_by_email(db, email: str):
        user = await db.users.find_one({"email": email})
        return UserModel.user_helper(user) if user else None

class EntryModel:
    @staticmethod
    def entry_helper(entry) -> dict:
        return {
            "id": str(entry["_id"]),
            "type": entry["type"],
            "date": entry["date"],
            "time": entry.get("time", ""),
            "platformId": entry["platformId"],
            "amount": entry["amount"],
            "distance": entry.get("distance"),
            "expenseType": entry.get("expenseType"),
            "notes": entry.get("notes"),
            "receiptUrl": entry.get("receiptUrl"),
            "userId": str(entry["userId"]),
            "createdAt": entry.get("createdAt", datetime.utcnow()),
            "updatedAt": entry.get("updatedAt", datetime.utcnow()),
        }
    
    @staticmethod
    async def create_entry(db, entry_data: dict):
        entry_data["createdAt"] = datetime.utcnow()
        entry_data["updatedAt"] = datetime.utcnow()
        entry_data["userId"] = ObjectId(entry_data["userId"])
        entry_data["platformId"] = ObjectId(entry_data["platformId"])
        result = await db.entries.insert_one(entry_data)
        entry = await db.entries.find_one({"_id": result.inserted_id})
        return EntryModel.entry_helper(entry)
    
    @staticmethod
    async def get_entries_by_user(db, user_id: str, limit: int = 100, skip: int = 0):
        entries = await db.entries.find(
            {"userId": ObjectId(user_id)}
        ).sort("date", -1).limit(limit).skip(skip).to_list(length=limit)
        return [EntryModel.entry_helper(entry) for entry in entries]
    
    @staticmethod
    async def get_entry_by_id(db, entry_id: str):
        entry = await db.entries.find_one({"_id": ObjectId(entry_id)})
        return EntryModel.entry_helper(entry) if entry else None

class PlatformModel:
    @staticmethod
    def platform_helper(platform) -> dict:
        return {
            "id": str(platform["_id"]),
            "name": platform["name"],
            "logo": platform.get("logo"),
            "userId": str(platform["userId"]),
            "createdAt": platform.get("createdAt", datetime.utcnow()),
        }
    
    @staticmethod
    async def create_platform(db, platform_data: dict):
        platform_data["createdAt"] = datetime.utcnow()
        platform_data["userId"] = ObjectId(platform_data["userId"])
        result = await db.platforms.insert_one(platform_data)
        platform = await db.platforms.find_one({"_id": result.inserted_id})
        return PlatformModel.platform_helper(platform)
    
    @staticmethod
    async def get_platforms_by_user(db, user_id: str):
        platforms = await db.platforms.find({"userId": ObjectId(user_id)}).to_list(length=100)
        return [PlatformModel.platform_helper(p) for p in platforms]

