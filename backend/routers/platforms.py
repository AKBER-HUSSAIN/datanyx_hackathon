from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from bson import ObjectId

from database import get_database
from models.schemas import PlatformCreate, PlatformResponse
from models.database import PlatformModel
from routers.auth import get_current_user

router = APIRouter()

@router.post("", response_model=PlatformResponse, status_code=status.HTTP_201_CREATED)
async def create_platform(
    platform_data: PlatformCreate,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Create a new platform"""
    platform_dict = platform_data.dict()
    platform_dict["userId"] = current_user["id"]
    
    # Check if platform already exists for user
    existing = await db.platforms.find_one({
        "userId": ObjectId(current_user["id"]),
        "name": platform_dict["name"]
    })
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Platform already exists"
        )
    
    platform = await PlatformModel.create_platform(db, platform_dict)
    return platform

@router.get("", response_model=List[PlatformResponse])
async def get_platforms(
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Get user platforms"""
    platforms = await PlatformModel.get_platforms_by_user(db, current_user["id"])
    return platforms

@router.delete("/{platform_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_platform(
    platform_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_database)
):
    """Delete a platform"""
    platform = await db.platforms.find_one({"_id": ObjectId(platform_id)})
    if not platform:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Platform not found"
        )
    
    if str(platform["userId"]) != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized"
        )
    
    await db.platforms.delete_one({"_id": ObjectId(platform_id)})
    return None

